import { ApiError, Context } from '@x-model/jmodel';
import { ProfileUpsert } from '../../ui/profiles/models/profile-upsert';
import { PROFILE_REPOSITORY } from './profile.repository';
import { PROFILE_STORE } from './profile.store';
import { AuthModel, authModel } from '@data/auth';

export async function loadProfile(this: Context): Promise<{ error: ApiError }> {
  const profileRepository = this.inject(PROFILE_REPOSITORY);
  const store = this.inject(PROFILE_STORE);
  const auth: AuthModel = this.inject(authModel as any);

  store.loadProfile();

  const userId = auth.refs.userId.$value as string;
  const { data, error } = await profileRepository.getProfile(userId);
  if (!error) {
    store.loadProfileSuccess(data);
  } else {
    store.loadProfileFailure();
  }

  return { error };
}

export async function updateProfile(this: Context, id: string): Promise<{ error: ApiError }> {
  const profileRepository = this.inject(PROFILE_REPOSITORY);
  const store = this.inject(PROFILE_STORE);
  const auth: AuthModel = this.inject(authModel as any);

  store.updateProfile();
  const model: ProfileUpsert = (store.state.get() as any).profileDraft as ProfileUpsert;
  const { data, error } = await profileRepository.updateProfile(id, model);

  if (!error) {
    store.updateProfileSuccess(data);
    auth.reloadUserContext();
  } else {
    store.updateProfileFailure();
  }

  return { error };
}
