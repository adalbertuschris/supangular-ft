import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ngContextBuilder, refToSignal } from '@web-fragments/ng-fragments';
import { ProfileModel, resolveProfileModel } from '@data/profiles/profile.model';
import { ProfileUpsert } from '../models/profile-upsert';
import { form$ } from './profile-form.fragment';
import {
  props,
  build,
  diDependencies,
  fragment,
  fragments,
  FragmentResultType,
  ExecutionContext
} from '@web-fragments/core';
import { isLoadingQuery, profileQuery } from '@data/profiles/profile.store';
import { ProfileResponse } from '@data/profiles';
import { Input } from '@core';

type ProfileInternalContext = {
  model: ProfileModel;
  _form: FragmentResultType<typeof form$>;
} & ExecutionContext;

const loadProfile$ = fragment(async ({ model, _form }: ProfileInternalContext) => {
  const { error } = await model.loadProfile();
  if (!error) _form.updateForm(model.state.get(profileQuery) as ProfileResponse);
});

const updateProfile$ = fragment(
  async ({ model, _form, _inject, _input: id }: ProfileInternalContext & Input<string>) => {
    const upsertModel: ProfileUpsert = _form.form.value as ProfileUpsert;
    const { error } = await model.updateProfile({ id, model: upsertModel });
    if (!error) _inject(Router).navigate(['/']);
  }
);

@Injectable()
export class ProfileContext extends build(
  ngContextBuilder(),
  diDependencies({
    model: resolveProfileModel()
  }),
  fragments({
    __form: form$,
    loadProfile: loadProfile$,
    updateProfile: updateProfile$
  }),
  props(({ __form }) => ({ _form: __form() })),
  props(({ model: { state }, _form }) => ({
    isLoading: refToSignal(state, isLoadingQuery),
    profile: refToSignal(state, profileQuery),
    form: _form.form
  }))
) {}
// implements ProfileInternalContext {}
