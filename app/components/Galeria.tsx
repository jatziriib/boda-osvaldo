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
        <button className="border px-4 py-1">Subir</button>
        <button className="border px-4 py-1">Álbum</button>
      </div>
    </section>
  );
}
