import { Component, Injectable, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { formFragment, ngContextBuilder } from '@web-fragments/ng-fragments';
import { ButtonComponent } from '@ui/shared';
import { ExecutionContext, FragmentResultType, build, fragment, fragments, props } from '@web-fragments/core';
import { AuthContext } from '@auth';

export type LoginInternalContext = {
  form: FragmentResultType<typeof form$>;
  authContext: AuthContext;
} & ExecutionContext;

const form$ = formFragment(({ _formBuilder }) =>
  _formBuilder.group({
    email: ['', [Validators.required, Validators.email]]
  })
);

const login$ = fragment(async ({ form, authContext }: LoginInternalContext) => {
  const email = form.value.email as string;
  await authContext.signIn(email);

  if (authContext.isLoginLinkSent()) {
    alert('Check your email for the login link!');
    form.reset();
  }
});

@Injectable()
class LoginContext extends build(
  ngContextBuilder(),
  props(() => ({
    authContext: inject(AuthContext)
  })),
  fragments({
    _form: form$
  }),
  props(({ _form }) => ({ form: _form() })),
  props(({ _exec, form, authContext }) => ({
    isSigningIn: authContext.isSigningIn,
    form,
    login: (): Promise<void> => _exec(login$)
  }))
) {}

@Component({
  selector: 'vt-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, ButtonComponent],
  providers: [LoginContext],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  loginContext = inject(LoginContext);
  isLoading = this.loginContext.isSigningIn;
  signInForm = this.loginContext.form;

  onSubmit(): void {
    this.loginContext.login();
  }
}
