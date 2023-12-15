import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { build, contextBuilder, diDependencies, fragment, fromFragments, publicApi } from '@web-fragments/ng-fragments';
import { provideProfileModel } from '@data/profiles/profile.model';
import { ProfileUpsert } from '../models/profile-upsert';
import { form$ } from './profile-form.fragment';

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
  contextBuilder(),
  diDependencies({
    model: provideProfileModel()
  }),
  fromFragments({ _form: (resolve) => resolve(form$) }),
  publicApi(({ _exec, model, _form }) => ({
    isLoading: model.isLoading,
    profile: model.profile,
    form: _form.form,
    loadProfile: async (): Promise<void> => _exec(loadProfile$),
    updateProfile: async (id: string): Promise<void> => _exec(updateProfile$, id)
  }))
) {}
// implements ProfileInternalContext {}
