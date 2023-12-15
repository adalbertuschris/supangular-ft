import { Component, Injectable, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import {
  ExecutionContext,
  FragmentResultType,
  build,
  contextBuilder,
  diDependencies,
  formFragment,
  fragment,
  fromFragments,
  publicApi
} from '@web-fragments/ng-fragments';
import { ButtonComponent } from '@ui/shared';
import { provideAuthModel } from '@data/auth';

export type LoginInternalContext = {
  form: FragmentResultType<typeof form$>;
  authModel: any;
} & ExecutionContext;

const form$ = formFragment(({ _formBuilder }) =>
  _formBuilder.group({
    email: ['', [Validators.required, Validators.email]]
  })
);

const login$ = fragment(async ({ form, authModel }: LoginInternalContext) => {
  const email = form.value.email as string;
  await authModel.signIn(email);

  if (authModel.isLoginLinkSent) {
    alert('Check your email for the login link!');
    form.reset();
  }
});

@Injectable()
class LoginContext extends build(
  contextBuilder(),
  diDependencies({
    authModel: provideAuthModel()
  }),
  fromFragments({ form: (resolve) => resolve(form$) }),
  publicApi(({ _exec, form, authModel }) => ({
    isSigningIn: authModel.isSigningIn,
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
