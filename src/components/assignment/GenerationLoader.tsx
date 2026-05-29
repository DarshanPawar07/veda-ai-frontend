export default function GenerationLoader() {

  return (

    <div
      className="
      bg-white
      rounded-[36px]
      border
      p-16
      flex
      flex-col
      items-center
      justify-center
      gap-8
    "
    >

      <div
        className="
        w-16
        h-16
        rounded-full
        border-[6px]
        border-gray-200
        border-t-black
        animate-spin
      "
      />

      <div className="text-center">

        <h2
          className="
          text-3xl
          font-black
          tracking-[-0.05em]
          mb-3
        "
        >
          Generating Question Paper
        </h2>

        <p
          className="
          text-gray-500
          text-lg
        "
        >
          AI is preparing your assignment...
        </p>

      </div>

    </div>
  );
}