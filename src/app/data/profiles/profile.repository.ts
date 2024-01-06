import {
  fragments,
  injectionToken,
  perLifetimeScope,
  context,
  FRAGMENTS,
  InjectionDef,
  PublicModel
} from '@web-fragments/core';
import { getProfileApi$, updateProfileApi$ } from './profile-data.fragments';

const profileFragments = {
  getProfile: getProfileApi$,
  updateProfile: updateProfileApi$
};

const profileRepository = {
  [FRAGMENTS]: {
    getProfile: getProfileApi$,
    updateProfile: updateProfileApi$
  }
};

export type ProfileRepository = PublicModel<typeof profileRepository>;

export const resolveProfileRepository = (): InjectionDef<ProfileRepository> =>
  perLifetimeScope(injectionToken('profileRepository'), () => context(fragments(profileRepository[FRAGMENTS])));
