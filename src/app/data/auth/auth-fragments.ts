import { ExecutionContext, fragment } from '@web-fragments/core';
import { Input } from '../../core';
import { AuthRepository } from './auth-repository';
import { AuthStore, sessionQuery, userContextLoadQuery, userContextQuery } from './auth-store';
import { AuthSession, UserContext } from '@auth';

export type AuthInternalContext = {
  store: AuthStore;
  authRepository: AuthRepository;
} & ExecutionContext;

export const init$ = fragment(({ store, _exec }: AuthInternalContext) => {
  let isLoadingUserContext = false;

  store.state.watch(userContextLoadQuery, () => (value): void => {
    if (value && !isLoadingUserContext) {
      const userId = (store.state.get(sessionQuery) as AuthSession).user.id;
      isLoadingUserContext = true;

      setTimeout(async () => {
        await _exec(loadUserContext$, userId);
        isLoadingUserContext = false;
      });
    }
  });
});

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

  if (state.get(userContextQuery)) {
    const userId = (state.get(userContextQuery) as UserContext).id;
    _exec(loadUserContext$, userId);
  }
});

export const signOut$ = fragment(async ({ store, authRepository }: AuthInternalContext) => {
  const { error } = await authRepository.signOut();

  if (!error) store.signOutSuccess();

  return { error };
});
