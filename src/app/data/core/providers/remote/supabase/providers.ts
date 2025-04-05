import { SupabaseClient, createClient } from '@supabase/supabase-js';
import { environment } from '../../../../../../environments/environment';
import { TOKEN, FACTORY, LIFETIME, Lifetime, Token } from '@x-model/jmodel';

export const SUPABASE_CLIENT: Token<SupabaseClient> = Symbol('SUPABASE_CLIENT');

export const supabaseClient = {
  [TOKEN]: SUPABASE_CLIENT,
  [LIFETIME]: Lifetime.singleton,
  [FACTORY]: () => {
    return createClient(environment.supabaseUrl, environment.supabaseKey);
  }
};
