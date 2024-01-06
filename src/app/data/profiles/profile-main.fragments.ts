import { ApiError } from '@web-fragments/ng-fragments';
import { ExecutionContext, fragment } from '@web-fragments/core';
import { Input } from '@core';
import { ProfileUpsert } from '../../ui/profiles/models/profile-upsert';
import { ProfileRepository } from './profile.repository';
import { ProfileStore } from './profile-store.fragment';
import { userIdQuery } from '@data/auth/auth-store';
import { AuthModel } from '@data/auth';

export type ProfileInternalContext = {
  store: ProfileStore;
  profileRepository: ProfileRepository;
  authModel: AuthModel;
} & ExecutionContext;

export const loadProfile$ = fragment(
  async ({ _inject, profileRepository, authModel, store }: ProfileInternalContext) => {
    store.loadProfile();

    const userId = authModel.state.get(userIdQuery) as string;
    const { data, error } = await profileRepository.getProfile(userId);
    if (!error) {
      store.loadProfileSuccess(data);
    } else {
      store.loadProfileFailure();
    }

    return { error };
  }
);

export const updateProfile$ = fragment<{ id: string; model: ProfileUpsert }, Promise<{ error: ApiError }>>(
  async ({
    _input,
    profileRepository,
    authModel,
    store
  }: ProfileInternalContext & Input<{ id: string; model: ProfileUpsert }>) => {
    store.updateProfile();
    const { data, error } = await profileRepository.updateProfile(_input);

    if (!error) {
      store.updateProfileSuccess(data);
      authModel.reloadUserContext();
    } else {
      store.updateProfileFailure();
    }

    return { error };
  }
);
