import { SupabaseClient } from '@supabase/supabase-js';
import { Context } from '@x-model/jmodel';

export type RepositoryContext = {
  client: SupabaseClient;
} & Context;
