import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface InquiryFileMeta {
  name: string;
  sizeLabel: string;
}

export interface ProjectInquiryPayload {
  reference_id: string;
  full_name: string;
  company: string | null;
  email: string;
  phone: string | null;
  location: string | null;
  project_type: string;
  required_service: string;
  project_details: string;
  attached_files: InquiryFileMeta[];
  status: 'new';
}

function isSafeSupabaseUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') return true;
    return parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
  } catch {
    return false;
  }
}

const rawUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const rawPublishableKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim();

const supabase: SupabaseClient | null =
  rawUrl && rawPublishableKey && isSafeSupabaseUrl(rawUrl)
    ? createClient(rawUrl, rawPublishableKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      })
    : null;

export interface SubmitInquiryResult {
  savedRemotely: boolean;
  errorMessage?: string;
}

export async function submitInquiryToSupabase(
  payload: ProjectInquiryPayload
): Promise<SubmitInquiryResult> {
  if (!supabase) {
    return { savedRemotely: false };
  }

  try {
    // INSERT only (no .select()) to align with strict insert-only RLS for anonymous visitors.
    const { error } = await supabase.from('project_inquiries').insert([payload]);
    if (error) {
      if (import.meta.env.DEV) {
        console.error('Supabase inquiry submission failed:', error.code);
      }
      return {
        savedRemotely: false,
        errorMessage: 'We could not send this online right now, so your brief was saved on this device.',
      };
    }
    return { savedRemotely: true };
  } catch {
    if (import.meta.env.DEV) {
      console.error('Supabase inquiry submission encountered a network error.');
    }
    return {
      savedRemotely: false,
      errorMessage: 'We could not reach the server right now, so your brief was saved on this device.',
    };
  }
}
