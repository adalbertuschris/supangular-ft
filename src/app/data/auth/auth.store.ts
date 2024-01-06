import { AuthSession, AuthUser, UserContext } from '@auth';
import { createGraph, createReactiveModel, fromFactory, injectionToken, singleton } from '@web-fragments/core';

export interface AuthState {
  isAuth: boolean;
  authUser: AuthUser;
  userContext: UserContext;
  session: AuthSession;
  isSigningIn: boolean;
  isLoadingUserContext: boolean;
  loginLinkSent: boolean;
}

const initialState: AuthState = {
  isAuth: undefined,
  authUser: undefined,
  userContext: undefined,
  session: undefined,
  isSigningIn: false,
  isLoadingUserContext: false,
  loginLinkSent: false
};

const _: any = null;

const graph = createGraph({ ...initialState, session: { user: { id: _, email: _ } } as AuthSession });
const { query } = graph;

export const userContextLoadQuery = query(
  (state) => state.isAuth,
  // problem z podpowiadaniem typu dla drugiej metody, myśli, że state to boolean
  (state) => state.userContext,
  ([isAuth, userContext]) => isAuth && !userContext
);
export const isAuthQuery = query((state) => state.isAuth);
export const userContextQuery = query((state) => state.userContext);
export const sessionQuery = query((state) => state.session);
export const userIdQuery = query((state) => state.session.user.id);
export const isSigningInQuery = query((state) => state.isSigningIn);
export const isLoginLinkSentQuery = query((state) => state.loginLinkSent);

export type AuthStore = ReturnType<typeof authStoreFactory>;

export const authStoreToken = injectionToken<AuthStore>('authStore');

export const resolveAuthStore = () => singleton(authStoreToken, fromFactory(authStoreFactory));

export function authStoreFactory() {
  const model = createReactiveModel(initialState);

  const signInViaLoginLink = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, isSigningIn: true })
    );

  const loginLinkSent = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, loginLinkSent: true, isSigningIn: false })
    );

  const signInFailure = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, isSigningIn: false })
    );

  const userAuthenticated = (session: AuthSession): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, session, isAuth: true })
    );

  const userNotAuthenticated = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, session: null, userContext: null, isAuth: false })
    );

  const loadUserContext = (): void =>
    model.set(
      query((state) => state),
      (state) => ({
        ...state,
        isLoadingUserContext: true
      })
    );

  const loadUserContextSuccess = (userContext: UserContext): void =>
    model.set(
      query((state) => state),
      (state) => ({
        ...state,
        userContext: { email: state.session.user.email, ...userContext },
        isLoadingUserContext: false
      })
    );

  const loadUserContextFailure = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, userContext: null, isLoadingUserContext: false })
    );

  const signOutSuccess = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, userContext: null, session: null, isAuth: false })
    );

  const destroy = (): void => model.destroy();

  return {
    state: model,
    graph,
    signInViaLoginLink,
    loginLinkSent,
    signInFailure,
    userAuthenticated,
    userNotAuthenticated,
    loadUserContext,
    loadUserContextSuccess,
    loadUserContextFailure,
    signOutSuccess,
    destroy
  };
}
