import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { build, contextBuilder, diDependencies, publicApi } from '@web-fragments/ng-fragments';
import { provideAuthModel } from '@data/auth';

@Injectable({ providedIn: 'root' })
export class AuthContext extends build(
  contextBuilder(),
  diDependencies({
    model: provideAuthModel()
  }),
  publicApi(({ model, _inject }) => ({
    // ...store.getters
    isSigningIn: model.isSigningIn,
    isLoginLinkSent: model.isLoginLinkSent,
    userContext: model.userContext,
    userId: model.userId,
    isAuth: model.isAuth,
    checkAuth: (): Promise<void> => model.checkAuth(),
    signIn: (email: string): Promise<void> => model.signIn(email), // _exec(loadUserContext$)
    signOut: async (): Promise<void> => {
      const { error } = await model.signOut();
      if (!error) {
        _inject(Router).navigate(['/login']);
      }
    },
    reloadUserContext: (): Promise<void> => model.reloadUserContext()
  }))
) {}
// implements AuthInternalContext {}
