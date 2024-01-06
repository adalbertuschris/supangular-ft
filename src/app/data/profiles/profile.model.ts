import { ApiError } from '@web-fragments/ng-fragments';
import {
  Context,
  context,
  diDependencies,
  fromFactory,
  injectionToken,
  perLifetimeScope,
  publicProps
} from '@web-fragments/core';
import { resolveProfileRepository } from './profile.repository';
import { loadProfile$, updateProfile$ } from './profile-main.fragments';
import { ProfileUpsert } from 'src/app/ui/profiles/models/profile-upsert';
import { resolveAuthModel } from '@data/auth';
import { ProfileStore, resolveProfileStore } from './profile-store.fragment';

export const profileModelToken = injectionToken<ProfileModel>('profileModel');

export type ProfileModel = {
  state: ProfileStore['state'];
  loadProfile: () => Promise<{ error: ApiError }>;
  updateProfile: (id: string, model: ProfileUpsert) => Promise<{ error: ApiError }>;
};

export const resolveProfileModel = () => perLifetimeScope(profileModelToken, fromFactory(profileModelFactory));

export const profileModelFactory = (): Context<ProfileModel> =>
  context(
    diDependencies({
      profileRepository: resolveProfileRepository(),
      authModel: resolveAuthModel(),
      store: resolveProfileStore()
    }),
    publicProps(({ _exec, store }) => ({
      state: store.state,
      loadProfile: (): Promise<{ error: ApiError }> => _exec(loadProfile$),
      updateProfile: (id: string, model: ProfileUpsert): Promise<{ error: ApiError }> =>
        _exec(updateProfile$, { id, model })
    }))
  );
