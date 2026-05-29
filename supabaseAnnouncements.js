/**
 * Supabase `announcements` table helpers.
 *
 * Table (public): announcements
 *   id         uuid PRIMARY KEY DEFAULT gen_random_uuid()
 *   title      text
 *   message    text
 *   created_at timestamptz DEFAULT now()
 *
 * CONNECTING TO YOUR EXISTING UI:
 * - To load for homepage: const rows = await getAnnouncements(); then map rows to your HTML.
 * - To publish from staff: await createAnnouncement(title, message) when user clicks Publish.
 */

import { supabase } from "./supabaseClient.js";

/**
 * @returns {Promise<{ data: Array<{id: string, title: string, message: string, created_at: string}> | null, error: Error | null }>}
 */
export async function getAnnouncements() {
  console.log("[NPW Supabase] getAnnouncements");
  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("id, title, message, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[NPW Supabase] getAnnouncements error", error.message);
      return { data: null, error: new Error(error.message) };
    }
    console.log("[NPW Supabase] getAnnouncements rows", data ? data.length : 0);
    return { data, error: null };
  } catch (err) {
    console.error("[NPW Supabase] getAnnouncements exception", err);
    return {
      data: null,
      error: err instanceof Error ? err : new Error(String(err)),
    };
  }
}

/**
 * @returns {Promise<{ data: object | null, error: Error | null }>}
 */
export async function createAnnouncement(title, message) {
  console.log("[NPW Supabase] createAnnouncement", { title: String(title).slice(0, 80) });
  try {
    const { data, error } = await supabase
      .from("announcements")
      .insert({
        title: String(title || "").trim(),
        message: String(message || ""),
      })
      .select()
      .single();

    if (error) {
      console.error("[NPW Supabase] createAnnouncement error", error.message);
      return { data: null, error: new Error(error.message) };
    }
    console.log("[NPW Supabase] createAnnouncement OK", data && data.id);
    return { data, error: null };
  } catch (err) {
    console.error("[NPW Supabase] createAnnouncement exception", err);
    return {
      data: null,
      error: err instanceof Error ? err : new Error(String(err)),
    };
  }
}
