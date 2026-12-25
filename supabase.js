
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://bdkqxcreetiosvjlueey.supabase.co';

const SUPABASE_KEY = 'sb_publishable_1TmJy1MDbdbN0Giq_ZWUOg_BA4_29DW';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);
