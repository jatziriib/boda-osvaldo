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
    <main className="min-h-screen flex items-center justify-center bg-[#B6B4B5]">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-80"
      >
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Accede a tu invitación
        </h1>

        <input
          type="text"
          placeholder="Usuario"
          className="border border-gray-300 w-full p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="border border-gray-300 w-full p-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <button className="bg-gray-800 text-white w-full py-2 rounded-full hover:bg-gray-900 transition">
          Entrar
        </button>
      </form>
    </main>
  );
}
