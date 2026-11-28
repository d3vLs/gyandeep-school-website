import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getSupabaseAdmin, verifyAdminRequest } from "@/lib/supabase-server";

const ALLOWED_CATEGORIES = new Set(["Admission", "Academic", "Holiday", "Event"]);

export async function GET(request: Request) {
  const user = await verifyAdminRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const admin = getSupabaseAdmin();
    const { data, error } = await admin
      .from("notices")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ notices: data ?? [] });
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
    const body = await request.json();
    const title = String(body.title || "").trim();
    const date_label = String(body.date_label || "").trim();
    const category = String(body.category || "Academic").trim();
    const summary = String(body.summary || "").trim();

    if (!title || !date_label || !summary) {
      return NextResponse.json(
        { error: "Title, date, and summary are required." },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json(
        { error: "Invalid notice category." },
        { status: 400 }
      );
    }

    const admin = getSupabaseAdmin();
    const { data, error } = await admin
      .from("notices")
      .insert([{ title, date_label, category, summary, is_active: true }])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("notices", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/academics");
    return NextResponse.json({ notice: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const user = await verifyAdminRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Notice ID is required." }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.is_active === "boolean") updates.is_active = body.is_active;
    if (typeof body.title === "string" && body.title.trim())
      updates.title = body.title.trim();
    if (typeof body.date_label === "string" && body.date_label.trim())
      updates.date_label = body.date_label.trim();
    if (typeof body.summary === "string" && body.summary.trim())
      updates.summary = body.summary.trim();
    if (
      typeof body.category === "string" &&
      ALLOWED_CATEGORIES.has(body.category.trim())
    ) {
      updates.category = body.category.trim();
    }

    const admin = getSupabaseAdmin();
    const { data, error } = await admin
      .from("notices")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("notices", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/academics");
    return NextResponse.json({ notice: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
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
      return NextResponse.json({ error: "Notice ID is required." }, { status: 400 });
    }

    const admin = getSupabaseAdmin();
    const { error } = await admin.from("notices").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("notices", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/academics");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
