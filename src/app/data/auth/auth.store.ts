import { AuthSession, AuthUser, UserContext } from '@auth';
import {
  FACTORY,
  LIFETIME,
  Lifetime,
  ReactiveModel,
  TOKEN,
  Token,
  computed,
  createReactiveModel,
  $field,
  $schema,
  _
} from '@x-model/jmodel';

export interface AuthState {
  isAuth: boolean;
  authUser: AuthUser;
  userContext: UserContext;
  session: AuthSession;
  isSigningIn: boolean;
  isLoadingUserContext: boolean;
  isLoginLinkSent: boolean;
}

// { skipUnset: true, skipDisabled: true } // it does not emit values when unset and when disabled
// skipUnset - behaviour for watch and for $value?
// if (isUnset(authModel)) { }

// const graph = createGraph({ ...initialState, session: { user: { id: _, email: _ } } as AuthSession });

function signInViaLoginLink(this: { refs: any }): void {
  this.refs.$value = { ...this.refs.$value, isSigningIn: true };
}

function loginLinkSent(this: { refs: any }): void {
  this.refs.$value = { ...this.refs.$value, isLoginLinkSent: true, isSigningIn: false };
}

function signInFailure(this: { refs: any }): void {
  this.refs.$value = { ...this.refs.$value, isSigningIn: false };
}

function userAuthenticated(this: { refs: any }, session: AuthSession): void {
  this.refs.$value = { ...this.refs.$value, session, isAuth: true };
}

function userNotAuthenticated(this: { refs: any }): void {
  this.refs.$value = { ...this.refs.$value, session: null, userContext: null, isAuth: false };
}

function loadUserContext(this: { refs: any }): void {
  this.refs.$value = { ...this.refs.$value, isLoadingUserContext: true };
}

function loadUserContextSuccess(this: { refs: any }, userContext: UserContext): void {
  const state = this.refs.$value;

  this.refs.$value = {
    ...this.refs.$value,
    userContext: { email: state.session.user.email, ...userContext },
    isLoadingUserContext: false
  };
}

function loadUserContextFailure(this: { refs: any }): void {
  this.refs.$value = {
    ...this.refs.$value,
    userContext: null,
    isLoadingUserContext: false
  };
}

function signOutSuccess(this: { refs: any }): void {
  this.refs.$value = {
    ...this.refs.$value,
    userContext: null,
    session: null,
    isAuth: false
  };
}

export function authStoreFactory() {
  const authModel = {
    isAuth: $field(_, { validators: [], disabled: true }),
    authUser: undefined,
    userContext: undefined,
    session: $schema({
      user: $schema({
        id: $schema(_, { readonly: true })
      })
    }),
    isSigningIn: false,
    isLoadingUserContext: false,
    isLoginLinkSent: false,
    version: 1,
    details: { title: 'title ' }
  };

  const model: ReactiveModel<AuthState> = createReactiveModel(authModel) as unknown as ReactiveModel<AuthState>;
  const refs = model.getRefs((schema) => schema);
  const userContextLoad = computed(refs.isAuth, refs.userContext, ([isAuth, userContext]) => isAuth && !userContext);
  refs['userId'] = refs.session.user.id;
  refs['userContextLoad'] = userContextLoad;
  const destroy = (): void => model.destroy();

  return {
    state: model,
    graph: model.graph,
    signInViaLoginLink,
    loginLinkSent,
    signInFailure,
    userAuthenticated,
    userNotAuthenticated,
    loadUserContext,
    loadUserContextSuccess,
    loadUserContextFailure,
    signOutSuccess,
    destroy,
    refs
  };
}

export type AuthStore = ReturnType<typeof authStoreFactory>;

export const AUTH_STORE: Token<AuthStore> = Symbol('AUTH_STORE');

export const authStore = {
  [TOKEN]: AUTH_STORE,
  [LIFETIME]: Lifetime.singleton,
  [FACTORY]: authStoreFactory
};
