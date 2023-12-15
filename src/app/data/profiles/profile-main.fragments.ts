import { ApiError, ExecutionContext, FragmentResultType, fragment } from '@web-fragments/ng-fragments';
import { AuthContext } from '@auth';
import { Input } from '@core';
import { ProfileUpsert } from '../../ui/profiles/models/profile-upsert';
import { store$ } from './profile-store.fragment';
import { ProfileRepository } from './profile.repository';

export type ProfileInternalContext = {
  store: FragmentResultType<typeof store$>;
  profileRepository: ProfileRepository;
  authModel: any;
} & ExecutionContext;

export const loadProfile$ = fragment(async ({ _inject, profileRepository, store }: ProfileInternalContext) => {
  store.loadProfile();

  const userId = _inject(AuthContext).userId();
  const { data, error } = await profileRepository.getProfile(userId);
  if (!error) {
    store.loadProfileSuccess(data);
  } else {
    store.loadProfileFailure();
  }

  return { error };
});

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
