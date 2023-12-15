import { Component, inject } from '@angular/core';
import { ProfileContext } from '../../fragments/profile.context';

@Component({
  selector: 'vt-my-profile-page',
  templateUrl: './my-profile-page.component.html',
  styleUrls: ['./my-profile-page.component.scss'],
  providers: [ProfileContext]
})
export class MyProfilePageComponent {
  context = inject(ProfileContext);
  profileForm = this.context.form;
  isLoading = this.context.isLoading;
  profile = this.context.profile;

  constructor() {
    this.context.loadProfile();
  }

  updateProfile(profileId: string): void {
    this.context.updateProfile(profileId);
  }
}
