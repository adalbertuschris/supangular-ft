import { FACTORY, LIFETIME, Lifetime, ReactiveModel, TOKEN, Token, createReactiveModel } from '@x-model/jmodel';
import { ProfileResponse } from '../profiles/models/profile-response';
import { Profile } from '../../ui/profiles/models/profile';
import { $field, required } from '@x-model/jmodel';

interface ProfileState {
  profileDraft: Pick<Profile, 'firstName' | 'lastName'>;
  profile: Profile;
  isLoading: boolean;
}

function loadProfile(this: { refs: { isLoading: any } }): void {
  this.refs.isLoading.$value = true;
}

function loadProfileSuccess(this: { refs: any }, profile: ProfileResponse): void {
  this.refs.$value = {
    ...this.refs.$value,
    profile,
    profileDraft: { firstName: profile.firstName, lastName: profile.lastName },
    isLoading: false
  };
}

function loadProfileFailure(this: { refs: any }): void {
  this.refs.$value = {
    ...this.refs.$value,
    profile: null,
    profileDraft: null,
    isLoading: false
  };
}

function updateProfile(): void {
  this.refs.$value = {
    ...this.refs.$value,
    isLoading: true
  };
}

function updateProfileSuccess(profile: ProfileResponse): void {
  this.refs.$value = {
    ...this.refs.$value,
    profile,
    profileDraft: { firstName: profile.firstName, lastName: profile.lastName },
    isLoading: false
  };
}

function updateProfileFailure(): void {
  this.refs.$value = {
    ...this.refs.$value,
    isLoading: false
  };
}

export function profileStoreFactory() {
  const profileModel = {
    profileDraft: {
      firstName: $field('Franek', { validators: [required] }),
      lastName: $field('', { validators: [required] })
    },
    profile: $field(undefined),
    isLoading: $field(false)
  };

  const model: ReactiveModel<ProfileState> = createReactiveModel(
    profileModel
  ) as unknown as ReactiveModel<ProfileState>;

  const destroy = (): void => model.destroy();

  return {
    state: model,
    graph: model.graph,
    loadProfile,
    loadProfileSuccess,
    loadProfileFailure,
    updateProfile,
    updateProfileSuccess,
    updateProfileFailure,
    destroy,
    refs: model.getRefs((schema) => schema)
  };
}

export type ProfileStore = ReturnType<typeof profileStoreFactory>;

export const PROFILE_STORE: Token<ProfileStore> = Symbol('PROFILE_STORE');

export const profileStore = {
  [TOKEN]: PROFILE_STORE,
  [LIFETIME]: Lifetime.scoped,
  [FACTORY]: profileStoreFactory
};
