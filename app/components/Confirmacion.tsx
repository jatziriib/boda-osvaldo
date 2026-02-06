"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Props {
  invitadoId: string;
}

export default function Confirmacion({ invitadoId }: Props) {
  const [asistencia, setAsistencia] = useState<"si" | "no" | null>(null);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const guardarConfirmacion = async () => {
    if (!asistencia) {
      setMensaje("Por favor selecciona una opción");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("invitado")
      .update({ confirmacion: asistencia })
      .eq("id", invitadoId);

    setLoading(false);

    if (error) {
      console.error(error);
      setMensaje("Error al guardar la confirmación");
    } else {
      setMensaje("¡Gracias por confirmar tu asistencia!");
    }
  };

  return (
    <section className="py-10 text-center">
      <h3 className="mb-4 font-semibold tracking-wide">
        CONFIRMAR ASISTENCIA
      </h3>

      <div className="flex flex-col gap-2 items-center">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="asistencia"
            onChange={() => setAsistencia("si")}
          />
          Sí, allí estaré
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="asistencia"
            onChange={() => setAsistencia("no")}
          />
          No podré asistir
        </label>
      </div>

      <button
        onClick={guardarConfirmacion}
        disabled={loading}
        className="mt-4 bg-green-400 px-6 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Guardando..." : "Enviar"}
      </button>

      {mensaje && (
        <p className="mt-4 text-sm text-gray-600">{mensaje}</p>
      )}
    </section>
  );
}
