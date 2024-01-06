import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ngContextBuilder, refToSignal } from '@web-fragments/ng-fragments';
import { resolveProfileModel } from '@data/profiles/profile.model';
import { ProfileUpsert } from '../models/profile-upsert';
import { form$ } from './profile-form.fragment';
import { props, build, diDependencies, fragment, fragments } from '@web-fragments/core';
import { isLoadingQuery, profileQuery } from '@data/profiles/profile-store.fragment';

const loadProfile$ = fragment(async ({ model, _form }: any) => {
  const { error } = await model.loadProfile();
  if (!error) _form.updateForm(model.profile());
});

const updateProfile$ = fragment(async ({ model, _form, _inject, _input: id }: any) => {
  const upsertModel: ProfileUpsert = _form.form.value as ProfileUpsert;
  const { error } = await model.updateProfile(id, upsertModel);
  if (!error) _inject(Router).navigate(['/']);
});

@Injectable()
export class ProfileContext extends build(
  ngContextBuilder(),
  diDependencies({
    model: resolveProfileModel()
  }),
  fragments({
    __form: form$
  }),
  props(({ __form }) => ({ _form: __form() })),
  props(({ _exec, model: { state }, _form }) => ({
    isLoading: refToSignal(state, isLoadingQuery),
    profile: refToSignal(state, profileQuery),
    form: _form.form,
    loadProfile: async (): Promise<void> => _exec(loadProfile$),
    updateProfile: async (id: string): Promise<void> => _exec(updateProfile$, id)
  }))
) {}
// implements ProfileInternalContext {}
