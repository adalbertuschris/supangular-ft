import { Injectable, Signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { authModel } from '@data/auth';
import { UserContext } from '@auth/models/user-context';
import { ngContextBuilder, refToSignal } from '@x-model/ng-model';

@Injectable({ providedIn: 'root' })
export class AuthContext extends ngContextBuilder({ model: authModel }) {
  router = inject(Router);
  isSigningIn: Signal<boolean> = refToSignal((this as any).model.refs.isSigningIn);
  isLoginLinkSent: Signal<boolean> = refToSignal((this as any).model.refs.isLoginLinkSent);
  userContext: Signal<UserContext> = refToSignal((this as any).model.refs.userContext);
  isAuth: Signal<boolean> = refToSignal((this as any).model.refs.isAuth);

  checkAuth(): Promise<void> {
    return (this as any).model.checkAuth();
  }

  signIn(email: string): Promise<void> {
    return (this as any).model.signIn(email);
  }

  async signOut(): Promise<void> {
    const { error } = await (this as any).model.signOut();
    if (!error) {
      this.router.navigate(['/login']);
    }
  }
}
