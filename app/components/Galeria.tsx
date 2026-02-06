import Link from "next/link";
export default function Galeria() {
  return (
    <section className="bg-[#a8e6cf] py-8 text-center">
       <img
        src="/foto.png"
        className="mx-auto mt-6 max-w-[360px]"
        alt="foto"
      />
      <p className="mb-4">Comparte fotos</p>
      <div className="flex justify-center gap-4">
        <Link
          href="https://photos.app.goo.gl/RtTg5J7q4J2zzuvW6"
          target="_blank"
          className="border px-4 py-1 inline-block"
        >
          Subir
      </Link>
       <Link
          href="https://photos.app.goo.gl/RtTg5J7q4J2zzuvW6"
          target="_blank"
          className="border px-4 py-1 inline-block"
        >
          Álbum
      </Link>
      </div>
    </section>
  );
}
