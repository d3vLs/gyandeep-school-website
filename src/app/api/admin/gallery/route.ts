import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getSupabaseAdmin, verifyAdminRequest } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const user = await verifyAdminRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const admin = getSupabaseAdmin();
    const { data, error } = await admin
      .from("gallery_photos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ photos: data ?? [] });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const user = await verifyAdminRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    const admin = getSupabaseAdmin();

    // Preferred path: direct client-to-Supabase Storage upload, then JSON metadata here
    if (contentType.includes("application/json")) {
      const body = await request.json();
      const caption = String(body.caption || "").trim();
      const category = String(body.category || "Campus").trim();
      const image_url = String(body.image_url || "").trim();
      const storage_path = String(body.storage_path || "").trim();

      if (!image_url || !storage_path) {
        return NextResponse.json(
          { error: "Missing image URL or storage path." },
          { status: 400 }
        );
      }

      const { data, error: dbError } = await admin
        .from("gallery_photos")
        .insert([
          {
            caption: caption || `${category} Photo`,
            category,
            image_url,
            storage_path,
          },
        ])
        .select()
        .single();

      if (dbError) {
        return NextResponse.json({ error: dbError.message }, { status: 500 });
      }

      revalidateTag("gallery", { expire: 0 });
      revalidatePath("/gallery");
      revalidatePath("/");
      return NextResponse.json({ photo: data }, { status: 201 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const caption = String(formData.get("caption") || "").trim();
    const category = String(formData.get("category") || "Campus").trim();

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Please choose an image file to upload." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files (JPG, PNG, WebP) are allowed." },
        { status: 400 }
      );
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image must be smaller than 8 MB." },
        { status: 400 }
      );
    }

    const safeExt = (file.name.split(".").pop() || "jpg").replace(/[^a-zA-Z0-9]/g, "");
    const storagePath = `${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${safeExt}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await admin.storage
      .from("gallery")
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: publicData } = admin.storage
      .from("gallery")
      .getPublicUrl(storagePath);

    const { data, error: dbError } = await admin
      .from("gallery_photos")
      .insert([
        {
          caption: caption || `${category} Photo`,
          category,
          image_url: publicData.publicUrl,
          storage_path: storagePath,
        },
      ])
      .select()
      .single();

    if (dbError) {
      await admin.storage.from("gallery").remove([storagePath]);
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    revalidateTag("gallery", { expire: 0 });
    revalidatePath("/gallery");
    revalidatePath("/");
    return NextResponse.json({ photo: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const user = await verifyAdminRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json({ error: "Photo ID is required." }, { status: 400 });
    }

    const admin = getSupabaseAdmin();
    const { data: existing } = await admin
      .from("gallery_photos")
      .select("storage_path")
      .eq("id", id)
      .single();

    if (existing?.storage_path && existing.storage_path !== "local") {
      await admin.storage.from("gallery").remove([existing.storage_path]);
    }

    const { error } = await admin.from("gallery_photos").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("gallery", { expire: 0 });
    revalidatePath("/gallery");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
