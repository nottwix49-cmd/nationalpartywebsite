/**
 * Supabase Auth helpers.
 *
 * CONNECTING TO YOUR EXISTING LOGIN FORM (login.html):
 * - On submit, call: await login(email, password)
 * - On success, redirect to admin.html (or your flow).
 * - On failure, show data.error.message.
 *
 * LOGOUT BUTTON (e.g. admin.html):
 * - await logout() then redirect to login.html.
 *
 * CHECK SESSION ON STAFF PAGES:
 * - const u = await getCurrentUser(); if (!u) redirect to login.
 */

import { supabase } from "./supabaseClient.js";

/**
 * @returns {{ data: import('@supabase/supabase-js').Session | null, error: Error | null }}
 */
export async function login(email, password) {
  console.log("[NPW Supabase] login attempt for", String(email).trim());
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: String(email).trim(),
      password: String(password),
    });
    if (error) {
      console.error("[NPW Supabase] login error", error.message);
      return { data: null, error };
    }
    console.log("[NPW Supabase] login OK", data.user && data.user.id);
    return { data, error: null };
  } catch (err) {
    console.error("[NPW Supabase] login exception", err);
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * @returns {{ error: Error | null }}
 */
export async function logout() {
  console.log("[NPW Supabase] logout");
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("[NPW Supabase] logout error", error.message);
      return { error };
    }
    return { error: null };
  } catch (err) {
    console.error("[NPW Supabase] logout exception", err);
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * @returns {Promise<import('@supabase/supabase-js').User | null>}
 */
export async function getCurrentUser() {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error("[NPW Supabase] getCurrentUser error", error.message);
      return null;
    }
    const user = data && data.user ? data.user : null;
    console.log("[NPW Supabase] getCurrentUser", user ? user.id : "(none)");
    return user;
  } catch (err) {
    console.error("[NPW Supabase] getCurrentUser exception", err);
    return null;
  }
}
