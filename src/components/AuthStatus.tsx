"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";

export function AuthStatus() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <span className="text-zinc-500 text-sm">Checking auth…</span>;
  if (session) {
    const email = session.user?.email ?? "Signed in";
    return <span className="text-zinc-600 dark:text-zinc-400 text-sm">Logged in as {email}</span>;
  }
  return <span className="text-zinc-500 text-sm">Not logged in</span>;
}
