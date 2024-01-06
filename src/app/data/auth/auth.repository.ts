import { getSession$, getUserContext$, signInViaLoginLin$, signOut$ } from './auth-data.fragments';
import {
  FRAGMENTS,
  InjectionDef,
  PublicModel,
  context,
  fragments,
  injectionToken,
  singleton
} from '@web-fragments/core';

const authRepository = {
  [FRAGMENTS]: {
    getSession: getSession$,
    signInViaLoginLink: signInViaLoginLin$,
    signOut: signOut$,
    getUserContext: getUserContext$
  }
};

export type AuthRepository = PublicModel<typeof authRepository>;

export const resolveAuthRepository = (): InjectionDef<AuthRepository> =>
  singleton(injectionToken('authRepository'), context(fragments(authRepository[FRAGMENTS])));
