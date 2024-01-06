import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { build, diDependencies, props } from '@web-fragments/core';
import { ngContextBuilder, refToSignal } from '@web-fragments/ng-fragments';
import { resolveAuthModel } from '@data/auth';
import { isAuthQuery, isLoginLinkSentQuery, isSigningInQuery, userContextQuery } from '@data/auth/auth.store';

@Injectable({ providedIn: 'root' })
export class AuthContext extends build(
  ngContextBuilder(),
  diDependencies({
    model: resolveAuthModel()
  }),
  props(({ model, model: { state }, _inject }) => ({
    isSigningIn: refToSignal(state, isSigningInQuery),
    isLoginLinkSent: refToSignal(state, isLoginLinkSentQuery),
    userContext: refToSignal(state, userContextQuery),
    isAuth: refToSignal(state, isAuthQuery),
    checkAuth: (): Promise<void> => model.checkAuth(),
    signIn: (email: string): Promise<void> => model.signIn(email), // _exec(loadUserContext$)
    signOut: async (): Promise<void> => {
      const { error } = await model.signOut();
      if (!error) {
        _inject(Router).navigate(['/login']);
      }
    }
  }))
) {}
// implements AuthInternalContext {}
