import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { UserProfile, BankDetails, DisplaySettings } from '../backend';
import { ExternalBlob } from '../backend';

// Profile queries
export function useGetCallerProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching && !!identity,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useUpdateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ displayName, email, phone }: { displayName: string; email: string; phone: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProfile(displayName, email, phone);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsProfileComplete() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<boolean>({
    queryKey: ['profileComplete', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isProfileComplete();
    },
    enabled: !!actor && !actorFetching && !!identity,
  });
}

// Admin queries
export function useIsAdmin() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<boolean>({
    queryKey: ['isAdmin', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        return false;
      }
    },
    enabled: !!actor && !actorFetching && !!identity,
    staleTime: 60000,
  });
}

// Bank details queries (admin only)
export function useGetBankDetails() {
  const { actor } = useActor();
  const { data: isAdmin } = useIsAdmin();

  return useQuery<BankDetails | null>({
    queryKey: ['bankDetails'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getBankDetails();
    },
    enabled: !!actor && !!isAdmin,
  });
}

export function useSetBankDetails() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (details: BankDetails) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setBankDetails(details);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bankDetails'] });
    },
  });
}

// Display settings queries
export function useGetDisplaySettings() {
  const { actor } = useActor();

  return useQuery<DisplaySettings | null>({
    queryKey: ['displaySettings'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDisplaySettings();
    },
    enabled: !!actor,
  });
}

export function useSetDisplaySettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: DisplaySettings) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setDisplaySettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['displaySettings'] });
      queryClient.invalidateQueries({ queryKey: ['upiId'] });
    },
  });
}

export function useGetUpiId() {
  const { actor } = useActor();

  return useQuery<string | null>({
    queryKey: ['upiId'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUpiId();
    },
    enabled: !!actor,
  });
}

// Note upload mutation
export function useUploadNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      title,
      description,
      subject,
      pdfBlob,
      isPremium,
    }: {
      title: string;
      description: string;
      subject: string;
      pdfBlob: ExternalBlob;
      isPremium: boolean;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadNote(title, description, subject, pdfBlob, isPremium);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['userUploads'] });
    },
  });
}

// Note moderation mutations
export function useApproveNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (noteId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.approveNote(noteId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['pendingNotes'] });
    },
  });
}

export function useRejectNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (noteId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.rejectNote(noteId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['pendingNotes'] });
    },
  });
}

// Purchase mutations
export function useRequestPurchase() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ noteId, paymentReference }: { noteId: string; paymentReference: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.requestPurchase(noteId, paymentReference);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
}

export function useApprovePurchase() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ noteId, userPrincipal }: { noteId: string; userPrincipal: string }) => {
      if (!actor) throw new Error('Actor not available');
      const principal = { __principal__: userPrincipal } as any;
      return actor.approvePurchase(noteId, principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
}

export function useRejectPurchase() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ noteId, userPrincipal }: { noteId: string; userPrincipal: string }) => {
      if (!actor) throw new Error('Actor not available');
      const principal = { __principal__: userPrincipal } as any;
      return actor.rejectPurchase(noteId, principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
}

// Engagement mutations
export function useLikeNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (noteId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.likeNote(noteId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
}

export function useRateNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ noteId, rating }: { noteId: string; rating: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.rateNote(noteId, BigInt(rating));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
}
