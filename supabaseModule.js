/**
 * Loads Supabase modules and exposes them on window for classic scripts (no import).
 *
 * LOAD ORDER in HTML:
 *   1. <script src="supabase-config.js"></script>
 *   2. <script type="module" src="supabaseModule.js"></script>
 *
 * Then from any script or inline handler:
 *   window.NPWSupabase.login(email, password)
 *   window.NPWSupabase.getAnnouncements()
 */

import { supabase } from "./supabaseClient.js";
import * as auth from "./supabaseAuth.js";
import * as announcements from "./supabaseAnnouncements.js";

window.NPWSupabase = {
  supabase,
  login: auth.login,
  logout: auth.logout,
  getCurrentUser: auth.getCurrentUser,
  getAnnouncements: announcements.getAnnouncements,
  createAnnouncement: announcements.createAnnouncement,
};

console.log("[NPW Supabase] NPWSupabase exposed on window");
