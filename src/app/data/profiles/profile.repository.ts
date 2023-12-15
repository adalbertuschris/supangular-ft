import {
  ApiResult,
  ExecutionContext,
  fragmentsToMethods,
  fromFactory,
  perLifetimeScope
} from '@web-fragments/ng-fragments';
import { ProfileResponse } from './models/profile-response';
import { ProfileUpsertRequest } from './models/profile-upsert-request';
import { getProfileApi$, updateProfileApi$ } from './profile-data.fragments';

const profileRepositoryToken = Symbol('profileRepository');

const fromFragments = (context, fragments) => fragmentsToMethods(fragments)(context);

export const provideProfileRepository = () =>
  perLifetimeScope(profileRepositoryToken, fromFactory(profileRepositoryFactory));

export const profileRepositoryFactory = (context: ExecutionContext) =>
  fromFragments(context, {
    getProfile: getProfileApi$,
    updateProfile: updateProfileApi$
  });

export type ProfileRepository = {
  getProfile: (userId: string) => Promise<ApiResult<ProfileResponse>>;
  updateProfile: (props: { id: string; model: ProfileUpsertRequest }) => Promise<ApiResult<ProfileResponse>>;
};
