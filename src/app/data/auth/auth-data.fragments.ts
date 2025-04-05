import { AuthSession, SupabaseClient } from '@supabase/supabase-js';
import { ApiError, ApiResult, Context } from '@x-model/jmodel';
import { UserContextResponse } from './models/user-context-response';
import { SignInResponse } from './models/sign-in-response';
import { mapSupabaseResponseToApiResult, supabaseClient } from '../core/providers/remote/supabase';

type UserContextSupabaseResponse = {
  id: string;
  first_name: string;
  last_name: string;
};

export function getSession(this: Context): Promise<ApiResult<{ session: AuthSession }>> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  return client.auth.getSession();
}

// TODO Change emailRedirectTo
export function signInViaLoginLink(this: Context, email: string): Promise<ApiResult<SignInResponse>> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  return client.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: 'http://localhost:4200/'
    }
  });
}

export function signOut(this: Context): Promise<{ error: ApiError }> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  return client.auth.signOut();
}

export async function getUserContext(this: Context, userId: string): Promise<ApiResult<UserContextResponse>> {
  const client: SupabaseClient = this.inject(supabaseClient as any);

  const response = await client
    .from('profiles')
    .select('id,last_name,first_name')
    .eq('id', userId)
    .single<UserContextSupabaseResponse>();

  return mapSupabaseResponseToApiResult(response);
}
