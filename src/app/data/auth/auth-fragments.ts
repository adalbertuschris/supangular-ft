import { ExecutionContext, FragmentResultType, fragment } from '@web-fragments/ng-fragments';
import { Input } from '../../core';
import { AuthRepository } from './auth-repository';
import { store$ } from './auth-store.fragment';

export type AuthInternalContext = {
  store: FragmentResultType<typeof store$>;
  authRepository: AuthRepository;
} & ExecutionContext;

export const checkAuth$ = fragment(async ({ store, authRepository }: AuthInternalContext) => {
  const { data } = await authRepository.getSession();

  if (data?.session) {
    store.userAuthenticated(data.session);
  } else {
    store.userNotAuthenticated();
  }
});

export const signInViaLoginLink$ = fragment(
  async ({ store, authRepository, _input: email }: AuthInternalContext & Input<string>) => {
    const { error } = await authRepository.signInViaLoginLink(email);

    if (!error) {
      store.loginLinkSent();
    } else {
      store.signInFailure();
    }
  }
);

export const loadUserContext$ = fragment(
  async ({ store, authRepository, _input: userId }: AuthInternalContext & Input<string>) => {
    store.loadUserContext();
    const { data, error } = await authRepository.getUserContext(userId);

    if (!error) {
      store.loadUserContextSuccess(data);
    } else {
      store.loadUserContextFailure();
    }
  }
);

export const reloadUserContext$ = fragment(async ({ _exec, store }: AuthInternalContext) => {
  const { state } = store;

  if (state().userContext) {
    const userId = state().userContext.id;
    _exec(loadUserContext$, userId);
  }
});

export const signOut$ = fragment(async ({ store, authRepository }: AuthInternalContext) => {
  const { error } = await authRepository.signOut();

  if (!error) store.signOutSuccess();

  return { error };
});
