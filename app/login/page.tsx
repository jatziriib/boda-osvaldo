"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { data, error } = await supabase
  .from("invitado")
  .select("*")
  .eq("usuario", usuario)
  .eq("password", password)
  .single();

if (error || !data) {
  setError("Usuario o contraseña incorrectos");
  return;
}

router.push(`/invitacion/${data.nombre}`);

  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50">
      <form className="bg-white p-8 rounded-2xl shadow-lg w-80" onSubmit={handleLogin}>
        <h1 className="text-2xl font-bold text-pink-600 mb-4 text-center">
          Accede a tu invitación
        </h1>

        <input
          type="text"
          placeholder="Usuario"
          className="border w-full p-2 mb-3 rounded"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="border w-full p-2 mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
        )}

        <button className="bg-pink-600 text-white w-full py-2 rounded hover:bg-pink-700">
          Entrar
        </button>
      </form>
    </main>
  );
}
