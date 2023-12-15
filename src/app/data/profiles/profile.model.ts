import {
  ApiError,
  ExecutionContext,
  build,
  diDependencies,
  from,
  fromFactory,
  fromFragments,
  perLifetimeScope,
  publicApi
} from '@web-fragments/ng-fragments';
import { provideProfileRepository } from './profile.repository';
import { loadProfile$, updateProfile$ } from './profile-main.fragments';
import { ProfileUpsert } from 'src/app/ui/profiles/models/profile-upsert';
import { store$ } from './profile-store.fragment';
import { provideAuthModel } from '@data/auth';

const profileModelToken = Symbol('profileModel');

export const provideProfileModel = () => perLifetimeScope(profileModelToken, fromFactory(profileModelFactory));

export const profileModelFactory = (context: ExecutionContext) =>
  build(
    from(context),
    diDependencies({
      profileRepository: provideProfileRepository(),
      authModel: provideAuthModel()
    }),
    fromFragments({ store: (resolve) => resolve(store$) }),
    publicApi(({ _exec, store }) => ({
      // ...store.getters
      isLoading: store.isLoading,
      profile: store.profile,
      // fromFragments
      loadProfile: (): Promise<{ error: ApiError }> => _exec(loadProfile$),
      updateProfile: (id: string, model: ProfileUpsert): Promise<{ error: ApiError }> =>
        _exec(updateProfile$, { id, model })
    }))
  );
