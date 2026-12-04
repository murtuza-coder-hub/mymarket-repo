"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function DashboardPage() {
  const supabase = createClient();
    const [profile, setProfile] = useState(null);
      const [email, setEmail] = useState("");
        const [loading, setLoading] = useState(true);

          useEffect(() => {
              async function load() {
                    const { data: { user } } = await supabase.auth.getUser();
                          if (!user) {
                                  window.location.href = "/login";
                                          return;
                                                }
                                                      setEmail(user.email);
                                                            const { data } = await supabase
                                                                    .from("profiles")
                                                                            .select("full_name, role")
                                                                                    .eq("id", user.id)
                                                                                            .single();
                                                                                                  setProfile(data);
                                                                                                        setLoading(false);
                                                                                                            }
                                                                                                                load();
                                                                                                                  }, []);

                                                                                                                    async function logout() {
                                                                                                                        await supabase.auth.signOut();
                                                                                                                            window.location.href = "/login";
                                                                                                                              }

                                                                                                                                if (loading) return <main style={{ padding: 16 }}>Loading...</main>;

                                                                                                                                  return (
                                                                                                                                      <main style={{ maxWidth: 480, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
                                                                                                                                            <h1>Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}</h1>
                                                                                                                                                  <p>Email: {email}</p>
                                                                                                                                                        <p>Your role: <b>{profile?.role ?? "unknown"}</b></p>
                                                                                                                                                              {profile?.role === "admin" && <p>You have admin access. The admin portal comes in a later part.</p>}
                                                                                                                                                                    <button onClick={logout} style={{ padding: "10px 16px", borderRadius: 8, border: 0, background: "#dc2626", color: "#fff" }}>
                                                                                                                                                                            Log out
                                                                                                                                                                                  </button>
                                                                                                                                                                                      </main>
                                                                                                                                                                                        );
                                                                                                                                                                                        }