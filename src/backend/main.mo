import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Mixin for blob storage
  include MixinStorage();

  // Mixin for authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type Timestamp = Int;
  public type NoteStatus = { #pending; #approved; #rejected };
  public type PurchaseStatus = { #pending; #approved; #rejected };
  public type DisplaySettings = {
    showUpiId : Bool;
    showDisclaimer : Bool;
  };

  public type UserProfile = {
    displayName : Text;
    email : Text;
    phone : Text;
    createdAt : Timestamp;
    savedDownloads : [Text];
  };

  public type Note = {
    id : Text;
    title : Text;
    description : Text;
    subject : Text;
    pdfBlob : Storage.ExternalBlob;
    uploader : Principal;
    status : NoteStatus;
    uploadDate : Timestamp;
    isPremium : Bool;
    downloadCount : Nat;
    likes : Nat;
    ratingSum : Nat;
    ratingCount : Nat;
  };

  public type PurchaseRequest = {
    user : Principal;
    noteId : Text;
    status : PurchaseStatus;
    paymentReference : ?Text;
    requestedAt : Timestamp;
  };

  public type BankDetails = {
    accountHolderName : Text;
    accountNumber : Text;
    ifsc : Text;
    bankName : Text;
    upiId : ?Text;
  };

  // State
  let userProfiles = Map.empty<Principal, UserProfile>();
  let notes = Map.empty<Text, Note>();
  let purchaseRequests = Map.empty<Text, Map.Map<Principal, PurchaseRequest>>();
  var bankDetails : ?BankDetails = null;
  var displaySettings : ?DisplaySettings = null;

  module Note {
    public func compareByUploadDate(a : Note, b : Note) : Order.Order {
      Int.compare(b.uploadDate, a.uploadDate);
    };

    public func compareByLikes(a : Note, b : Note) : Order.Order {
      Int.compare(b.likes, a.likes);
    };

    public func compareByRating(a : Note, b : Note) : Order.Order {
      let avgA = if (a.ratingCount == 0) { 0 } else { a.ratingSum / a.ratingCount };
      let avgB = if (b.ratingCount == 0) { 0 } else { b.ratingSum / b.ratingCount };
      Int.compare(avgB, avgA);
    };
  };

  // User Management
  public shared ({ caller }) func updateProfile(displayName : Text, email : Text, phone : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };

    let existingProfile = userProfiles.get(caller);
    let savedDownloads = switch (existingProfile) {
      case (null) { [] };
      case (?profile) { profile.savedDownloads };
    };

    let newProfile : UserProfile = {
      displayName;
      email;
      phone;
      createdAt = switch (existingProfile) {
        case (null) { Time.now() };
        case (?profile) { profile.createdAt };
      };
      savedDownloads;
    };
    userProfiles.add(caller, newProfile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCallerProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public query ({ caller }) func isProfileComplete() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check profile status");
    };
    switch (userProfiles.get(caller)) {
      case (null) { false };
      case (?profile) {
        profile.displayName != "" and profile.email != "" and profile.phone != "";
      };
    };
  };

  // Note & PDF Management
  public shared ({ caller }) func uploadNote(title : Text, description : Text, subject : Text, pdfBlob : Storage.ExternalBlob, isPremium : Bool) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upload notes");
    };

    let note : Note = {
      id = (notes.size() + 1).toText();
      title;
      description;
      subject;
      pdfBlob;
      uploader = caller;
      status = #pending;
      uploadDate = Time.now();
      isPremium;
      downloadCount = 0;
      likes = 0;
      ratingSum = 0;
      ratingCount = 0;
    };
    notes.add(note.id, note);
    note.id;
  };

  public shared ({ caller }) func approveNote(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve notes");
    };
    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        notes.add(id, { note with status = #approved });
      };
    };
  };

  public shared ({ caller }) func rejectNote(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reject notes");
    };
    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        notes.add(id, { note with status = #rejected });
      };
    };
  };

  // Helper function to check if user has purchased premium note
  func hasPurchasedNote(user : Principal, noteId : Text) : Bool {
    switch (purchaseRequests.get(noteId)) {
      case (null) { false };
      case (?requests) {
        switch (requests.get(user)) {
          case (null) { false };
          case (?request) { request.status == #approved };
        };
      };
    };
  };

  public query ({ caller }) func getNotePdf(id : Text) : async Storage.ExternalBlob {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can download notes");
    };

    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        // Check if note is approved
        if (note.status != #approved) {
          Runtime.trap("Note is not approved for download");
        };

        // Check premium access
        if (note.isPremium) {
          let isOwner = note.uploader == caller;
          let isAdmin = AccessControl.isAdmin(accessControlState, caller);
          let hasPurchased = hasPurchasedNote(caller, id);

          if (not (isOwner or isAdmin or hasPurchased)) {
            Runtime.trap("Unauthorized: Premium note requires purchase");
          };
        };

        // Increment download count
        notes.add(id, { note with downloadCount = note.downloadCount + 1 });

        // Add to user's saved downloads
        switch (userProfiles.get(caller)) {
          case (null) { /* User profile doesn't exist, skip saving */ };
          case (?profile) {
            let alreadySaved = profile.savedDownloads.find(func(noteId) { noteId == id });
            if (alreadySaved == null) {
              let updatedDownloads = profile.savedDownloads.concat([id]);
              userProfiles.add(caller, { profile with savedDownloads = updatedDownloads });
            };
          };
        };

        note.pdfBlob;
      };
    };
  };

  public shared ({ caller }) func likeNote(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like notes");
    };

    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        if (note.status != #approved) {
          Runtime.trap("Cannot like unapproved notes");
        };
        notes.add(id, { note with likes = note.likes + 1 });
      };
    };
  };

  public shared ({ caller }) func rateNote(id : Text, rating : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can rate notes");
    };

    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };

    switch (notes.get(id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        if (note.status != #approved) {
          Runtime.trap("Cannot rate unapproved notes");
        };
        notes.add(id, {
          note with
          ratingSum = note.ratingSum + rating;
          ratingCount = note.ratingCount + 1;
        });
      };
    };
  };

  // Purchase Requests
  public shared ({ caller }) func requestPurchase(noteId : Text, paymentReference : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can request purchases");
    };

    // Verify note exists and is premium
    switch (notes.get(noteId)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?note) {
        if (not note.isPremium) {
          Runtime.trap("Note is not a premium note");
        };
        if (note.status != #approved) {
          Runtime.trap("Cannot purchase unapproved notes");
        };
      };
    };

    let purchaseRequest : PurchaseRequest = {
      user = caller;
      noteId;
      status = #pending;
      paymentReference = ?paymentReference;
      requestedAt = Time.now();
    };

    switch (purchaseRequests.get(noteId)) {
      case (null) {
        let newMap = Map.empty<Principal, PurchaseRequest>();
        newMap.add(caller, purchaseRequest);
        purchaseRequests.add(noteId, newMap);
      };
      case (?existingMap) {
        existingMap.add(caller, purchaseRequest);
      };
    };
  };

  public shared ({ caller }) func approvePurchase(noteId : Text, user : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve purchases");
    };

    switch (purchaseRequests.get(noteId)) {
      case (null) { Runtime.trap("No purchase requests for this note") };
      case (?requests) {
        switch (requests.get(user)) {
          case (null) { Runtime.trap("No purchase request for this user") };
          case (?request) {
            requests.add(user, { request with status = #approved });
          };
        };
      };
    };
  };

  public shared ({ caller }) func rejectPurchase(noteId : Text, user : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reject purchases");
    };

    switch (purchaseRequests.get(noteId)) {
      case (null) { Runtime.trap("No purchase requests for this note") };
      case (?requests) {
        switch (requests.get(user)) {
          case (null) { Runtime.trap("No purchase request for this user") };
          case (?request) {
            requests.add(user, { request with status = #rejected });
          };
        };
      };
    };
  };

  // Bank Details / Display Settings
  public shared ({ caller }) func setBankDetails(details : BankDetails) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can modify bank details");
    };
    bankDetails := ?details;
  };

  public query ({ caller }) func getBankDetails() : async ?BankDetails {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view bank details");
    };
    bankDetails;
  };

  public shared ({ caller }) func setDisplaySettings(settings : DisplaySettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can modify display settings");
    };
    displaySettings := ?settings;
  };

  public query func getDisplaySettings() : async ?DisplaySettings {
    displaySettings;
  };

  public query func getUpiId() : async ?Text {
    // Public access - users need to see UPI ID for payment
    switch (displaySettings) {
      case (null) { null };
      case (?settings) {
        if (not settings.showUpiId) {
          return null;
        };
        switch (bankDetails) {
          case (null) { null };
          case (?details) { details.upiId };
        };
      };
    };
  };
};
