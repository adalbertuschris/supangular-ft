import { resolveAuthRepository } from './auth.repository';
import {
  checkAuth$,
  init$,
  loadUserContext$,
  reloadUserContext$,
  signInViaLoginLink$,
  signOut$
} from './auth-main.fragments';
import { AuthStore, resolveAuthStore } from './auth.store';
import {
  DEPENDENCIES,
  FRAGMENTS,
  InjectionDef,
  PublicModel,
  context,
  diDependencies,
  fragments,
  injectionToken,
  props,
  singleton
} from '@web-fragments/core';

const authModel = {
  [DEPENDENCIES]: {
    _authRepository: resolveAuthRepository(),
    _store: resolveAuthStore()
  },
  [FRAGMENTS]: {
    _loadUserContext: loadUserContext$,
    checkAuth: checkAuth$,
    signIn: signInViaLoginLink$,
    signOut: signOut$,
    reloadUserContext: reloadUserContext$,
    onInit: init$
  }
};

export type AuthModel = PublicModel<typeof authModel> & { state: AuthStore['state'] };

export const authModelToken = injectionToken<AuthModel>('authModel');

export const resolveAuthModel = (): InjectionDef<AuthModel> =>
  singleton(authModelToken, () =>
    context(
      diDependencies(authModel[DEPENDENCIES]),
      fragments(authModel[FRAGMENTS]),
      props(({ _store }) => ({
        state: _store.state
      }))
    )
  );
