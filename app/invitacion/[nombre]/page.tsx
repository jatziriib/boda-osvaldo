import { supabase } from "@/lib/supabaseClient";

import Hero from "@/app/components/Hero";
import MusicPlayer from "@/app/components/MusicPlayer";
import Countdown from "@/app//components/Countdown";
import Evento from "@/app/components/Evento";
import Galeria from "@/app/components/Galeria";
import Confirmacion from "@/app/components/Confirmacion";
import { greatVibes } from "@/app/layout";

interface Props {
  params: Promise<{ nombre: string }>;
}

export default async function InvitacionPage({ params }: Props) {
  const { nombre } = await params;

  const { data: invitado } = await supabase
    .from("invitado")
    .select("*")
    .eq("nombre", decodeURIComponent(nombre))
    .single();

  if (!invitado) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>No se encontró la invitación</p>
      </main>
    );
  }

  return (
    <main className="bg-white text-center">
   
      <Hero />
         <MusicPlayer />
      <section className="px-6 py-8">
        <h2 className={`${greatVibes.className} text-4xl md:text-5xl font-semibold`}>¡Estás invitado!</h2>
        <p className="mt-4 text-gray-600">
          Nos encantaría que seas parte de este momento tan especial para nosotros.
        </p>
      </section>


      <Countdown />
      <section className="py-6 text-center">
        <p className={`${greatVibes.className} text-3xl md:text-4xl mb-2`}>
          {invitado.nombre.replaceAll("_", " ")}
        </p>


        <p className="text-lg text-gray-700">
          <strong>{invitado.invitados}</strong> Pases Asignados
        </p>
      </section>

      <img
        src="/ceremonia.png"
        className="mx-auto mt-6 max-w-[360px]"
        alt="ceremonia"
      />
      <Evento titulo="Ceremonia" fecha="27 FEB" hora="5:40 PM" />
      <img
        src="/celebracion.png"
        className="mx-auto mt-6 max-w-[360px]"
        alt="celebracion"
      />
      <Evento titulo="Celebración" fecha="27 FEB" hora="7:40 PM" />

      <section className="py-10 flex justify-center">
  <div className="flex items-center gap-6">

    {/* ICONO */}
    <img
      src="/formal.png"
      alt="Dress Code"
      className="w-16 h-auto"
    />

    {/* LINEA VERTICAL */}
    <div className="h-16 w-px bg-gray-400" />

    {/* TEXTO */}
    <div className="text-left">
      <h3 className="text-lg font-semibold tracking-wide">
        DRESS CODE
      </h3>
      <p className="text-sm text-gray-600">
        Formal
      </p>
    </div>

  </div>
</section>

      <Galeria />

      <Confirmacion invitadoId={invitado.id} />

      <footer className="py-10">
        <p className="italic">Te esperamos</p>
        <p className={`${greatVibes.className} py-12  text-4xl md:text-5xl font-semibold`}>Edith y Osvaldo</p>
      </footer>

    </main>
  );
}
