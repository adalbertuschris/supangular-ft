import { effect, untracked } from '@angular/core';
import {
  ApiError,
  ExecutionContext,
  build,
  diDependencies,
  from,
  fromFactory,
  fromFragments,
  hooks,
  publicApi,
  singleton
} from '@web-fragments/ng-fragments';
import { provideAuthRepository } from './auth-repository';
import {
  AuthInternalContext,
  checkAuth$,
  loadUserContext$,
  reloadUserContext$,
  signInViaLoginLink$,
  signOut$
} from './auth-fragments';
import { store$ } from './auth-store.fragment';

const authModelToken = Symbol('authModel');

export const provideAuthModel = () => singleton(authModelToken, fromFactory(authModelFactory));

export const authModelFactory = (context: ExecutionContext) =>
  build(
    from(context),
    diDependencies({
      authRepository: provideAuthRepository()
    }),
    fromFragments({ store: (resolve) => resolve(store$) }),
    hooks((context) => ({
      onInit: (): void => init(context)
    })),
    publicApi(({ _exec, store }) => ({
      // ...store.getters
      isSigningIn: store.isSigningIn,
      isLoginLinkSent: store.isLoginLinkSent,
      userContext: store.userContext,
      userId: store.userId,
      isAuth: store.isAuth,
      // fromFragments
      checkAuth: (): Promise<void> => _exec(checkAuth$), // _exec(loadUserContext$)
      signIn: (email: string): Promise<void> => _exec(signInViaLoginLink$, email), // _exec(loadUserContext$)
      signOut: (): Promise<{ error: ApiError }> => _exec(signOut$),
      reloadUserContext: (): Promise<void> => _exec(reloadUserContext$)
    }))
  );

// TODO rewrite - in model we shouldn't use angular deps
const init = (context: AuthInternalContext) => {
  const isAuth = context.store.isAuth;
  const userContext = context.store.userContext;
  let isLoadingUserContext = false;

  effect(() => {
    if (isAuth() && !untracked(() => userContext()) && !isLoadingUserContext) {
      const userId = untracked(() => context.store.session()).user.id;
      isLoadingUserContext = true;

      setTimeout(async () => {
        await context._exec(loadUserContext$, userId);
        isLoadingUserContext = false;
      });
    }
  });
};
