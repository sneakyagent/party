import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface PotluckItem {
  id: string;
  item_name: string;
  guest_name: string;
  category: string;
  created_at: string;
}

export interface RSVP {
  id: string;
  name: string;
  email: string;
  attending: boolean;
  guest_count: number;
  dietary_restrictions?: string;
  created_at: string;
}
