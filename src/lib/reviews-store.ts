import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { getSupabaseServerAdmin } from "@/lib/supabase-server";

export interface ClientReview {
  id: string;
  clientName: string;
  role: string;
  company: string;
  serviceTaken: string;
  rating: number;
  reviewText: string;
  published: boolean;
  createdAt: string;
}

const LOCAL_FILE = path.join(process.cwd(), "data", "reviews.json");

async function readLocalReviews(): Promise<ClientReview[]> {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalReviews(items: ClientReview[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(items, null, 2), "utf-8");
}

export async function listReviews(includeUnpublished = false): Promise<ClientReview[]> {
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    let query = supabase
      .from("client_reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (!includeUnpublished) {
      query = query.eq("published", true);
    }

    const { data, error } = await query;
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        clientName: row.client_name,
        role: row.role,
        company: row.company,
        serviceTaken: row.service_taken,
        rating: row.rating,
        reviewText: row.review_text,
        published: row.published,
        createdAt: row.created_at,
      }));
    }
  }

  const local = await readLocalReviews();
  const filtered = includeUnpublished ? local : local.filter((r) => r.published);
  return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createReview(
  input: Omit<ClientReview, "id" | "createdAt">
): Promise<ClientReview> {
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("client_reviews")
      .insert({
        client_name: input.clientName,
        role: input.role,
        company: input.company,
        service_taken: input.serviceTaken,
        rating: input.rating,
        review_text: input.reviewText,
        published: input.published,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return {
      id: data.id,
      clientName: data.client_name,
      role: data.role,
      company: data.company,
      serviceTaken: data.service_taken,
      rating: data.rating,
      reviewText: data.review_text,
      published: data.published,
      createdAt: data.created_at,
    };
  }

  const item: ClientReview = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const existing = await readLocalReviews();
  existing.unshift(item);
  await writeLocalReviews(existing);
  return item;
}

export async function toggleReviewPublished(
  id: string,
  published: boolean
): Promise<boolean> {
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    const { error } = await supabase
      .from("client_reviews")
      .update({ published })
      .eq("id", id);
    return !error;
  }

  const existing = await readLocalReviews();
  const idx = existing.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  existing[idx].published = published;
  await writeLocalReviews(existing);
  return true;
}

export async function deleteReview(id: string): Promise<boolean> {
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    const { error } = await supabase.from("client_reviews").delete().eq("id", id);
    return !error;
  }

  const existing = await readLocalReviews();
  const next = existing.filter((r) => r.id !== id);
  if (next.length === existing.length) return false;
  await writeLocalReviews(next);
  return true;
}
