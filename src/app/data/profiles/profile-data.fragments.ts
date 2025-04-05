import { SupabaseClient } from '@supabase/supabase-js';
import { ProfileUpsertRequest } from './models/profile-upsert-request';
import { ProfileResponse } from './models/profile-response';
import { mapSupabaseResponseToApiResult, supabaseClient, supabasePayload } from '../core/providers/remote/supabase';
import { ApiResult } from '../core/models/api-result';
import { Context } from '@x-model/jmodel';

type ProfileSupabaseResponse = {
  id: string;
  first_name: string;
  last_name: string;
};

type ProfileUpsertSupabasePayload = Omit<ProfileSupabaseResponse, 'id'> & {
  updated_at: string;
};

export async function getProfileApi(this: Context, userId: string): Promise<ApiResult<ProfileResponse>> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  return mapSupabaseResponseToApiResult(
    await client.from('profiles').select(`*`).eq('id', userId).single<ProfileSupabaseResponse>()
  );
}

export async function updateProfileApi(
  this: Context,
  id: string,
  model: ProfileUpsertRequest
): Promise<ApiResult<ProfileResponse>> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  const payload: ProfileUpsertSupabasePayload = supabasePayload({
    ...model,
    updatedAt: new Date().toISOString()
  });

  return mapSupabaseResponseToApiResult(
    await client.from('profiles').update(payload).eq('id', id).select().single<ProfileSupabaseResponse>()
  );
}

// @Injectable({
//   providedIn: 'root'
// })
// export class ProfileDataService {
//   constructor(private readonly supabaseClient: SupabaseClient) {}

//   getProfile(userId: string): Observable<ProfileResponse> {
//     return fromSupabase<SupabaseResponse<ProfileSupabaseResponse>, ProfileResponse>(
//       this.supabaseClient.from('profiles').select(`*`).eq('id', userId).single()
//     );
//   }

//   updateProfile(id: string, model: ProfileUpsertRequest): Observable<ProfileResponse> {
//     const payload: ProfileUpsertSupabasePayload = supabasePayload({
//       ...model,
//       updatedAt: new Date().toISOString()
//     });

//     return fromSupabase<SupabaseResponse<ProfileSupabaseResponse>, ProfileResponse>(
//       this.supabaseClient.from('profiles').update(payload).eq('id', id).select().single()
//     );
//   }
// }
