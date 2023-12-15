import {
  ApiError,
  ApiResult,
  ExecutionContext,
  fragmentsToMethods,
  fromFactory,
  singleton
} from '@web-fragments/ng-fragments';
import { getSessionApi$, getUserContextApi$, signInViaLoginLinkApi$, signOutApi$ } from './auth-data.fragments';
import { Session } from '@supabase/supabase-js';
import { SignInResponse } from './models/sign-in-response';
import { UserContextResponse } from './models/user-context-response';

const authRepositoryToken = Symbol('authRepository');

const fromFragments = (context, fragments) => fragmentsToMethods(fragments)(context);

export const provideAuthRepository = () => singleton(authRepositoryToken, fromFactory(authRepositoryFactory));

export const authRepositoryFactory = (context: ExecutionContext) =>
  fromFragments(context, {
    getSession: getSessionApi$,
    signInViaLoginLink: signInViaLoginLinkApi$,
    signOut: signOutApi$,
    getUserContext: getUserContextApi$
  });

export type AuthRepository = {
  getSession: () => Promise<
    ApiResult<{
      session: Session;
    }>
  >;
  signInViaLoginLink: (email: string) => Promise<ApiResult<SignInResponse>>;
  signOut: () => Promise<{
    error: ApiError;
  }>;
  getUserContext: (userId: string) => Promise<ApiResult<UserContextResponse>>;
};
