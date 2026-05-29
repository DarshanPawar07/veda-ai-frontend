export default function Header() {

  return (

    <header
      className="
      h-[90px]
      flex
      items-center
      justify-between
      mb-10
    "
    >

      <div>

        <p
          className="
          text-sm
          uppercase
          tracking-[0.3em]
          text-gray-500
          mb-3
        "
        >
          AI Assignment Platform
        </p>

        <h1
          className="
          text-[42px]
          font-black
          tracking-[-0.06em]
        "
        >
          Dashboard
        </h1>

      </div>

      <div
        className="
        h-[58px]
        px-6
        rounded-2xl
        bg-white
        border
        flex
        items-center
        gap-3
      "
      >

        <div
          className="
          w-3
          h-3
          rounded-full
          bg-green-500
        "
        />

        <p
          className="
          font-semibold
        "
        >
          Backend Connected
        </p>

      </div>

    </header>
  );
}