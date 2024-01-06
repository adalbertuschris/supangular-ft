import { ApiError, ApiResult } from '@web-fragments/ng-fragments';
import { getSessionApi$, getUserContextApi$, signInViaLoginLinkApi$, signOutApi$ } from './auth-data.fragments';
import { SignInResponse } from './models/sign-in-response';
import { UserContextResponse } from './models/user-context-response';
import {
  FragmentFactory,
  context,
  fragments,
  fromFactory,
  injectionToken,
  publicProps,
  singleton
} from '@web-fragments/core';
import { InjectionDef } from '@web-fragments/core/builder-props/di-dependencies';

type ResolvedFragment<T> = T extends FragmentFactory<infer Tin, infer Tout> ? (input?: Tin) => Tout : never;

const authRepositoryFactory = () =>
  context(
    fragments({
      getSession: getSessionApi$,
      signInViaLoginLink: signInViaLoginLinkApi$,
      signOut: signOutApi$,
      getUserContext: getUserContextApi$
    }),
    // TODO Problem z typem zwracanym, context posiada również exec
    publicProps((context) => context)
  );

export type AuthRepository = {
  getSession: ResolvedFragment<typeof getSessionApi$>;
  signInViaLoginLink: (email: string) => Promise<ApiResult<SignInResponse>>;
  signOut: () => Promise<{
    error: ApiError;
  }>;
  getUserContext: (userId: string) => Promise<ApiResult<UserContextResponse>>;
};

export const authRepositoryToken = injectionToken<AuthRepository>('authRepository');

export const resolveAuthRepository = (): InjectionDef<AuthRepository> =>
  singleton(authRepositoryToken, fromFactory(authRepositoryFactory));
