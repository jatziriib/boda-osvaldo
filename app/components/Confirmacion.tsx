"use client";

interface Props {
  invitadoId: string;
}

export default function Confirmacion({ invitadoId }: Props) {
  return (
    <section className="py-10 text-center">
      <h3 className="mb-4">CONFIRMAR ASISTENCIA</h3>

      <div className="flex flex-col gap-2">
        <label>
          <input type="radio" name="asistencia" /> Sí, allí estaré
        </label>
        <label>
          <input type="radio" name="asistencia" /> No podré asistir
        </label>
      </div>

      <button
        className="mt-4 bg-green-400 px-6 py-2 rounded"
        onClick={() => console.log("Invitado:", invitadoId)}
      >
        Enviar
      </button>
    </section>
  );
}
