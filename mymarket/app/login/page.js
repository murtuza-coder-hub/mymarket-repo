"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const supabase = createClient();
    const [mode, setMode] = useState("login");
      const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
          const [name, setName] = useState("");
            const [message, setMessage] = useState("");
              const [loading, setLoading] = useState(false);

                async function handleSubmit(e) {
                    e.preventDefault();
                        setLoading(true);
                            setMessage("");

                                if (mode === "signup") {
                                      const { error } = await supabase.auth.signUp({
                                              email,
                                                      password,
                                                              options: { data: { full_name: name } },
                                                                    });
                                                                          if (error) setMessage(error.message);
                                                                                else setMessage("Account created. Check your email to confirm, then log in.");
                                                                                    } else {
                                                                                          const { error } = await supabase.auth.signInWithPassword({ email, password });
                                                                                                if (error) setMessage(error.message);
                                                                                                      else window.location.href = "/dashboard";
                                                                                                          }
                                                                                                              setLoading(false);
                                                                                                                }

                                                                                                                  const input = {
                                                                                                                      width: "100%",
                                                                                                                          padding: 10,
                                                                                                                              margin: "4px 0 12px",
                                                                                                                                  borderRadius: 8,
                                                                                                                                      border: "1px solid #ccc",
                                                                                                                                          fontSize: 16,
                                                                                                                                            };

                                                                                                                                              return (
                                                                                                                                                  <main style={{ maxWidth: 380, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
                                                                                                                                                        <h1>{mode === "login" ? "Log in" : "Create account"}</h1>
                                                                                                                                                              <form onSubmit={handleSubmit}>
                                                                                                                                                                      {mode === "signup" && (
                                                                                                                                                                                <>
                                                                                                                                                                                            <label>Full name</label>
                                                                                                                                                                                                        <input style={input} value={name} onChange={(e) => setName(e.target.value)} required />
                                                                                                                                                                                                                  </>
                                                                                                                                                                                                                          )}
                                                                                                                                                                                                                                  <label>Email</label>
                                                                                                                                                                                                                                          <input style={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                                                                                                                                                                                                                                  <label>Password</label>
                                                                                                                                                                                                                                                          <input style={input} type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
                                                                                                                                                                                                                                                                  <button disabled={loading} style={{ width: "100%", padding: 12, borderRadius: 8, border: 0, background: "#4f46e5", color: "#fff", fontSize: 16 }}>
                                                                                                                                                                                                                                                                            {loading ? "Please wait..." : mode === "login" ? "Log in" : "Sign up"}
                                                                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                                                                          </form>
                                                                                                                                                                                                                                                                                                <p style={{ color: "#667085" }}>{message}</p>
                                                                                                                                                                                                                                                                                                      <button
                                                                                                                                                                                                                                                                                                              onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}
                                                                                                                                                                                                                                                                                                                      style={{ background: "none", border: 0, color: "#4f46e5", padding: 0, cursor: "pointer" }}
                                                                                                                                                                                                                                                                                                                            >
                                                                                                                                                                                                                                                                                                                                    {mode === "login" ? "No account? Sign up" : "Already have an account? Log in"}
                                                                                                                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                                                                                                              </main>
                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                }