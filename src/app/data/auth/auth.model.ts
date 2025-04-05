import { checkAuth, init, reloadUserContext, signInViaLoginLink, signOut } from './auth-main.fragments';
import { AUTH_REPOSITORY, authRepository } from './auth.repository';
import { AUTH_STORE, authStore } from './auth.store';
import { Context, FACTORY, LIFETIME, Lifetime, PROVIDERS, TOKEN, Token } from '@x-model/jmodel';

const authModelFactory = ({ execute, inject }: Context, { onInit }) => {
  onInit(() => execute(init));

  return {
    checkAuth: () => execute(checkAuth),
    signIn: (email) => execute(signInViaLoginLink, email),
    signOut: () => execute(signOut),
    reloadUserContext: () => execute(reloadUserContext),
    refs: inject(AUTH_STORE).refs
  };
};

export type AuthModel = ReturnType<typeof authModelFactory>;

export const AUTH_MODEL: Token<AuthModel> = Symbol('AUTH_MODEL');

export const authModel = {
  [TOKEN]: AUTH_MODEL,
  [PROVIDERS]: {
    [AUTH_REPOSITORY]: authRepository,
    [AUTH_STORE]: authStore
  },
  [LIFETIME]: Lifetime.singleton,
  [FACTORY]: authModelFactory
};
