import {
  DEPENDENCIES,
  FRAGMENTS,
  InjectionDef,
  PublicModel,
  context,
  diDependencies,
  fragments,
  injectionToken,
  perLifetimeScope,
  props
} from '@web-fragments/core';
import { resolveProfileRepository } from './profile.repository';
import { loadProfile$, updateProfile$ } from './profile-main.fragments';
import { resolveAuthModel } from '@data/auth';
import { ProfileStore, resolveProfileStore } from './profile.store';

const profileModel = {
  [DEPENDENCIES]: {
    _profileRepository: resolveProfileRepository(),
    _authModel: resolveAuthModel(),
    _store: resolveProfileStore()
  },
  [FRAGMENTS]: {
    loadProfile: loadProfile$,
    updateProfile: updateProfile$
  }
};

const profileDependencies = {
  _profileRepository: resolveProfileRepository(),
  _authModel: resolveAuthModel(),
  _store: resolveProfileStore()
};

const profileFragments = {
  loadProfile: loadProfile$,
  updateProfile: updateProfile$
};

export type ProfileModel = PublicModel<typeof profileModel> & { state: ProfileStore['state'] };

export const profileModelToken = injectionToken<ProfileModel>('profileModel');

export const resolveProfileModel = (): InjectionDef<ProfileModel> =>
  perLifetimeScope(profileModelToken, () =>
    context(
      diDependencies(profileModel[DEPENDENCIES]),
      fragments(profileModel[FRAGMENTS]),
      props(({ _store }) => ({
        state: _store.state
      }))
    )
  );
