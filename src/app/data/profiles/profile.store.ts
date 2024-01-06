import { createGraph, createReactiveModel, fromFactory, injectionToken, perLifetimeScope } from '@web-fragments/core';
import { ProfileResponse } from '@data/profiles';
import { Profile } from '../../ui/profiles/models/profile';

interface ProfileState {
  profile: Profile;
  isLoading: boolean;
}

const initialState: ProfileState = {
  profile: null,
  isLoading: false
};

const graph = createGraph(initialState);
const { query } = graph;

export const isLoadingQuery = query((state) => state.isLoading);
export const profileQuery = query((state) => state.profile);

export const profileStoreToken = injectionToken<ProfileStore>('profileStore');

export const resolveProfileStore = () => perLifetimeScope(profileStoreToken, fromFactory(profileStoreFactory));

export type ProfileStore = ReturnType<typeof profileStoreFactory>;

export function profileStoreFactory() {
  const model = createReactiveModel(initialState);

  const loadProfile = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, isLoading: true })
    );

  const loadProfileSuccess = (profile: ProfileResponse): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, profile, isLoading: false })
    );

  const loadProfileFailure = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, profile: null, isLoading: false })
    );

  const updateProfile = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, isLoading: true })
    );

  const updateProfileSuccess = (profile: ProfileResponse): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, profile, isLoading: false })
    );

  const updateProfileFailure = (): void =>
    model.set(
      query((state) => state),
      (state) => ({ ...state, isLoading: false })
    );

  const destroy = (): void => model.destroy();

  return {
    state: model,
    graph,
    loadProfile,
    loadProfileSuccess,
    loadProfileFailure,
    updateProfile,
    updateProfileSuccess,
    updateProfileFailure,
    destroy
  };
}
