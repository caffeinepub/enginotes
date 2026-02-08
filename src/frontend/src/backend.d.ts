import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface DisplaySettings {
    showUpiId: boolean;
    showDisclaimer: boolean;
}
export interface BankDetails {
    ifsc: string;
    accountHolderName: string;
    bankName: string;
    upiId?: string;
    accountNumber: string;
}
export type Timestamp = bigint;
export interface UserProfile {
    displayName: string;
    createdAt: Timestamp;
    email: string;
    phone: string;
    savedDownloads: Array<string>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    approveNote(id: string): Promise<void>;
    approvePurchase(noteId: string, user: Principal): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getBankDetails(): Promise<BankDetails | null>;
    getCallerProfile(): Promise<UserProfile | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDisplaySettings(): Promise<DisplaySettings | null>;
    getNotePdf(id: string): Promise<ExternalBlob>;
    getUpiId(): Promise<string | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isProfileComplete(): Promise<boolean>;
    likeNote(id: string): Promise<void>;
    rateNote(id: string, rating: bigint): Promise<void>;
    rejectNote(id: string): Promise<void>;
    rejectPurchase(noteId: string, user: Principal): Promise<void>;
    requestPurchase(noteId: string, paymentReference: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setBankDetails(details: BankDetails): Promise<void>;
    setDisplaySettings(settings: DisplaySettings): Promise<void>;
    updateProfile(displayName: string, email: string, phone: string): Promise<void>;
    uploadNote(title: string, description: string, subject: string, pdfBlob: ExternalBlob, isPremium: boolean): Promise<string>;
}
