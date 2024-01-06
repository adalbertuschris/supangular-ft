import { ApiError } from '@web-fragments/ng-fragments';
import { resolveAuthRepository } from './auth-repository';
import {
  checkAuth$,
  init$,
  loadUserContext$,
  reloadUserContext$,
  signInViaLoginLink$,
  signOut$
} from './auth-fragments';
import { AuthStore, resolveAuthStore } from './auth-store';
import {
  Context,
  context,
  diDependencies,
  fragments,
  fromFactory,
  injectionToken,
  publicProps,
  singleton
} from '@web-fragments/core';
import { InjectionDef } from '@web-fragments/core/builder-props/di-dependencies';

export type AuthModel = {
  state: AuthStore['state'];
  checkAuth: () => Promise<void>;
  signIn: (email: string) => Promise<void>;
  signOut: () => Promise<{ error: ApiError }>;
  reloadUserContext: () => Promise<void>;
};

export const authModelFactory = (): Context<AuthModel> =>
  context(
    diDependencies({
      authRepository: resolveAuthRepository(),
      store: resolveAuthStore()
    }),
    fragments({
      checkAuth: checkAuth$,
      signIn: signInViaLoginLink$,
      signOut: signOut$,
      loadUserContext: loadUserContext$,
      reloadUserContext: reloadUserContext$,
      onInit: init$
    }),
    publicProps(({ store, checkAuth, signIn, signOut, reloadUserContext }) => ({
      state: store.state,
      checkAuth,
      signIn,
      signOut,
      reloadUserContext
    }))
  );

export const authModelToken = injectionToken<AuthModel>('authModel');

export const resolveAuthModel = (): InjectionDef<AuthModel> => singleton(authModelToken, fromFactory(authModelFactory));
