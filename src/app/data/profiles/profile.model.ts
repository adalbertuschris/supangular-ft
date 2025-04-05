import { Context, FACTORY, LIFETIME, Lifetime, PROVIDERS, TOKEN, Token } from '@x-model/jmodel';
import { loadProfile, updateProfile } from './profile-main.fragments';
import { PROFILE_STORE, profileStore } from './profile.store';
import { PROFILE_REPOSITORY, profileRepository } from './profile.repository';

const profileModelFactory = ({ execute, inject }: Context) => ({
  loadProfile: () => execute(loadProfile),
  updateProfile: (id: string) => execute(updateProfile, id),
  refs: inject(PROFILE_STORE).refs
});

export type ProfileModel = ReturnType<typeof profileModelFactory>;

export const PROFILE_MODEL: Token<ProfileModel> = Symbol('PROFILE_MODEL');

export const profileModel = {
  [TOKEN]: PROFILE_MODEL,
  [PROVIDERS]: {
    [PROFILE_REPOSITORY]: profileRepository,
    [PROFILE_STORE]: profileStore
  },
  [LIFETIME]: Lifetime.scoped,
  [FACTORY]: profileModelFactory
};
