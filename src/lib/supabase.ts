import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { schoolData, type NoticeItem } from "@/data/school";

export interface GalleryPhotoRecord {
  id: string;
  caption: string;
  category: string;
  image_url: string;
  storage_path?: string;
  created_at?: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

let browserClient: SupabaseClient | null = null;

export function getSupabaseBrowser(): SupabaseClient {
  if (!browserClient) {
    browserClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return browserClient;
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Missing Supabase server environment variables.");
  }
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function verifyAdminRequest(request: Request) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;

  try {
    const admin = getSupabaseAdmin();
    const { data, error } = await admin.auth.getUser(token);
    if (error || !data.user) return null;
    return data.user;
  } catch {
    return null;
  }
}

export async function getPublicNotices(limit = 50): Promise<NoticeItem[]> {
  if (!supabaseUrl || !supabaseAnonKey) return schoolData.notices.slice(0, limit);

  try {
    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
    });
    const { data, error } = await client
      .from("notices")
      .select("id, title, date_label, category, summary")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) {
      return schoolData.notices.slice(0, limit);
    }

    return data.map((row) => ({
      id: String(row.id),
      title: row.title,
      date: row.date_label,
      category: row.category as NoticeItem["category"],
      summary: row.summary,
    }));
  } catch {
    return schoolData.notices;
  }
}

export async function getPublicGalleryPhotos(
  limit?: number
): Promise<GalleryPhotoRecord[]> {
  const fallback: GalleryPhotoRecord[] = [
    {
      id: "default-about",
      caption: "Gyan Deep Public School Campus",
      category: "Campus",
      image_url: schoolData.images.about,
    },
    ...schoolData.images.sliders.map((s, idx) => ({
      id: `default-slider-${idx}`,
      caption: s.caption,
      category: "Campus",
      image_url: s.src,
    })),
  ];

  if (!supabaseUrl || !supabaseAnonKey) {
    return limit ? fallback.slice(0, limit) : fallback;
  }

  try {
    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
    });
    let query = client
      .from("gallery_photos")
      .select("id, caption, category, image_url, created_at")
      .order("created_at", { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      return limit ? fallback.slice(0, limit) : fallback;
    }

    return data;
  } catch {
    return limit ? fallback.slice(0, limit) : fallback;
  }
}
