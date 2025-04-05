import { Component, Injectable, Signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ngContextBuilder, refToSignal } from '@x-model/ng-model';
import { Profile } from '../../models/profile';
import { isFirstChange, isValid } from '@x-model/jmodel';
import { profileModel } from '@data/profiles/profile.model';

@Injectable()
export class ProfileContext extends ngContextBuilder({ model: profileModel }) {}

@Component({
  selector: 'vt-my-profile-page',
  templateUrl: './my-profile-page.component.html',
  styleUrls: ['./my-profile-page.component.scss'],
  providers: [ProfileContext]
})
export class MyProfilePageComponent {
  router = inject(Router);
  model = (inject(ProfileContext) as any)?.model;
  form = this.model.refs.profileDraft;
  isLoading: Signal<boolean> = refToSignal(this.model.refs.isLoading as any);
  profile: Signal<Profile> = refToSignal(this.model.refs.profile as any);

  constructor() {
    this.model.loadProfile();
  }

  async updateProfile(): Promise<void> {
    const { error } = await this.model.updateProfile(this.profile().id);
    if (!error) this.router.navigate(['/']);
  }

  isValid(): boolean {
    return isValid(this.form);
  }

  isTouched(signal): boolean {
    return isFirstChange(signal);
  }
}
