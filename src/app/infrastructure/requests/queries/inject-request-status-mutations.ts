import { computed, inject } from '@angular/core';
import { toast } from '@spartan-ng/brain/sonner';
import {
  injectMutation,
  injectMutationState,
  Mutation,
  QueryClient,
} from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { Paged } from '../../../shared/types/pagination-types';
import { RequestApiService } from '../services/request-api-service';
import { Request, RequestStatus, RequestStatusChange } from '../types/request-types';
import { requestKeys } from './request-keys';

export function injectRequestStatusMutation() {
  const requestApi = inject(RequestApiService);
  const queryClient = inject(QueryClient);
  const mutationKey = requestKeys.statusChanges();

  const setStatus = (id: string, status: RequestStatus) => {
    const withStatus = (request: Request) => (request.id === id ? { ...request, status } : request);
    queryClient.setQueriesData<Paged<Request>>(
      { queryKey: requestKeys.lists() },
      (page) => page && { ...page, content: page.content.map(withStatus) },
    );
    queryClient.setQueryData<Request>(
      requestKeys.detail(id),
      (request) => request && withStatus(request),
    );
  };

  return injectMutation(() => ({
    mutationKey,
    mutationFn: ({ request, status }: RequestStatusChange) =>
      firstValueFrom(requestApi.update(request.id, { status })),
    onMutate: async ({ request, status }: RequestStatusChange) => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: requestKeys.lists() }),
        queryClient.cancelQueries({ queryKey: requestKeys.detail(request.id) }),
      ]);
      setStatus(request.id, status);
    },
    onSuccess: () => {
      toast.success('Estado de la solicitud actualizado correctamente');
    },
    onError: (_error: Error, { request }: RequestStatusChange) => {
      setStatus(request.id, request.status);
    },
    onSettled: async () => {
      if (queryClient.isMutating({ mutationKey }) === 1) {
        await queryClient.invalidateQueries({ queryKey: requestKeys.all });
      }
    },
  }));
}

export function injectPendingStatusRequestIds() {
  const requestIds = injectMutationState(() => ({
    filters: { mutationKey: requestKeys.statusChanges(), status: 'pending' },
    select: (mutation: Mutation<unknown, Error, RequestStatusChange>) =>
      mutation.state.variables?.request.id,
  }));

  return computed(() => new Set(requestIds()));
}
