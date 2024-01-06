import { ApiResult } from '@web-fragments/ng-fragments';
import { fragments, fromFactory, injectionToken, perLifetimeScope, publicProps, context } from '@web-fragments/core';
import { ProfileResponse } from './models/profile-response';
import { ProfileUpsertRequest } from './models/profile-upsert-request';
import { getProfileApi$, updateProfileApi$ } from './profile-data.fragments';

export const profileRepositoryToken = injectionToken<ProfileRepository>('profileRepository');

export const resolveProfileRepository = () =>
  perLifetimeScope(profileRepositoryToken, fromFactory(profileRepositoryFactory));

export const profileRepositoryFactory = () =>
  context(
    fragments({
      getProfile: getProfileApi$,
      updateProfile: updateProfileApi$
    }),
    publicProps((context) => context)
  );

export type ProfileRepository = {
  getProfile: (userId: string) => Promise<ApiResult<ProfileResponse>>;
  updateProfile: (props: { id: string; model: ProfileUpsertRequest }) => Promise<ApiResult<ProfileResponse>>;
};
