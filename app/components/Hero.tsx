import { greatVibes } from "../layout";

export default function Hero() {
  return (
    <section className="py-0 text-center bg-[#B6B4B5] text-white">
      <h1 className={`${greatVibes.className} py-12  text-4xl md:text-5xl font-semibold`}>
        Edith y Osvaldo
      </h1>

      <p className="py-0 mt-4 text-xl tracking-wide font-semibold">
        ¡Nos casamos!
      </p>
      <img
        src="/b.png"
        className="mx-auto mt-6 max-w-[360px]"
        alt="Novios"
      />
    </section>
  );
}
