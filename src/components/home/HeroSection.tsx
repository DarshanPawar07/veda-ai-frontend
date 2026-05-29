export default function HeroSection() {

  return (

    <section
      className="
      w-full
      flex
      justify-center
    "
    >

      <div
        className="
        w-full
        max-w-[1050px]
        bg-black
        text-white
        rounded-[36px]
        px-14
        py-16
        min-h-[280px]
        relative
        overflow-hidden
      "
      >

        {/* GRID EFFECT */}

        <div
          className="
          absolute
          inset-0
          opacity-[0.05]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:42px_42px]
        "
        />

        {/* CONTENT */}

        <div
          className="
          relative
          z-10
          flex
          flex-col
          items-center
          text-center
        "
        >

          <p
            className="
            uppercase
            text-sm
            tracking-[0.32em]
            text-gray-400
            mb-7
          "
          >
            AI Powered Generation
          </p>

          <h1
            className="
            text-[72px]
            leading-[0.95]
            font-black
            tracking-[-0.08em]
            max-w-[760px]
          "
          >
            Generate beautiful assignments instantly.
          </h1>

        </div>

      </div>

    </section>
  );
}