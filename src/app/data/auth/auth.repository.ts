import { Context, FACTORY, LIFETIME, Lifetime, TOKEN, Token } from '@x-model/jmodel';
import { getSession, getUserContext, signInViaLoginLink, signOut } from './auth-data.fragments';

const authRepositoryFactory = ({ execute }: Context) => ({
  getSession: () => execute(getSession),
  signInViaLoginLink: (email) => execute(signInViaLoginLink, email),
  signOut: () => execute(signOut),
  getUserContext: (userId) => execute(getUserContext, userId)
});

export const AUTH_REPOSITORY: Token<ReturnType<typeof authRepositoryFactory>> = Symbol('AUTH_REPOSITORY');

export const authRepository = {
  [TOKEN]: AUTH_REPOSITORY,
  [LIFETIME]: Lifetime.transient,
  [FACTORY]: authRepositoryFactory
};
