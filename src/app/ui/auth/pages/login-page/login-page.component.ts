import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '@ui/shared';
import { AuthContext } from '@auth';

export const createLoginForm = () =>
  inject(FormBuilder).group({
    email: ['', [Validators.required, Validators.email]]
  });

@Component({
  selector: 'vt-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, ButtonComponent],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  authContext = inject(AuthContext);
  isLoading = this.authContext.isSigningIn;
  signInForm = createLoginForm();

  async onSubmit(): Promise<void> {
    const email = this.signInForm.value.email as string;
    await this.authContext.signIn(email);

    if (this.authContext.isLoginLinkSent()) {
      alert('Check your email for the login link!');
      this.signInForm.reset();
    }
  }
}
