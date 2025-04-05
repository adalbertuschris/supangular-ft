import { TOKEN, LIFETIME, Lifetime, FACTORY, Token, Context } from '@x-model/jmodel';
import { getProfileApi, updateProfileApi } from './profile-data.fragments';
import { ProfileUpsertRequest } from './models/profile-upsert-request';

const profileRepositoryFactory = ({ execute }: Context) => ({
  getProfile: (userId) => execute(getProfileApi, userId),
  updateProfile: (id: string, model: ProfileUpsertRequest) => execute(updateProfileApi, id, model)
});

export const PROFILE_REPOSITORY: Token<ReturnType<typeof profileRepositoryFactory>> = Symbol('PROFILE_REPOSITORY');

export const profileRepository = {
  [TOKEN]: PROFILE_REPOSITORY,
  [LIFETIME]: Lifetime.transient,
  [FACTORY]: profileRepositoryFactory
};
