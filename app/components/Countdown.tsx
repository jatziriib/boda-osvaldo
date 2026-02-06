"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const fechaEvento = new Date("2026-02-27T17:40:00");

  const [time, setTime] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const ahora = new Date().getTime();
      const diferencia = fechaEvento.getTime() - ahora;

      if (diferencia <= 0) return;

      setTime({
        dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
        horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
        minutos: Math.floor((diferencia / (1000 * 60)) % 60),
        segundos: Math.floor((diferencia / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex flex-col items-center my-8">
      {/* CONTADOR */}
      <div className="grid grid-cols-4 gap-4 text-center py-10">
        <ContadorItem valor={time.dias} label="Días" />
        <ContadorItem valor={time.horas} label="Horas" />
        <ContadorItem valor={time.minutos} label="Minutos" />
        <ContadorItem valor={time.segundos} label="Segundos" />
      </div>

     

     <button
      onClick={() =>
        window.open(
          "https://www.google.com/calendar/render?action=TEMPLATE" +
            "&text=Boda+Edith+y+Osvaldo" +
            "&dates=20260912T190000/20260912T230000" +
            "&details=¡Nos+casamos!+Te+esperamos+Osvaldo+Edith." +
            "&location=La+Copula.",
          "_blank"
        )
      }
      className="flex items-center gap-2 px-4 py-2 bg-white shadow rounded-md text-sm"
    >
      Agendar Recordatorio
    </button>

    </section>
  );
}

function ContadorItem({
  valor,
  label,
}: {
  valor: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center text-lg font-semibold text-gray-800">
        {valor}
      </div>
      <span className="text-xs mt-1 text-gray-700">{label}</span>
    </div>
  );
}
