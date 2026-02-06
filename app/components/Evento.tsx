import { greatVibes } from "../layout";
interface Props {
  titulo: string;
  fecha: string;
  hora: string;
}

export default function Evento({ titulo, fecha, hora }: Props) {
  return (
    <section className="py-6 text-center">
      <h3 className={`${greatVibes.className} py-12 text-5xl md:text-6xl font-semibold`}>
        {titulo}
      </h3>

      <p className="py-1 text-3xl md:text-4xl italic">{fecha}</p>
      <p className="py-4">{hora}</p>

      <a
        href="https://maps.app.goo.gl/ojCc3RmLQRhDE8F3A"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-2 text-green-500 text-sm underline"
      >
        Ver ubicación
      </a>
    </section>
  );
}

