interface EmptyStateProps {
  title: string;
  description: string;
}

export default function EmptyState({
  title,
  description,
}: EmptyStateProps) {

  return (

    <div
      className="
      bg-white
      rounded-[32px]
      border
      p-14
      text-center
    "
    >

      <div
        className="
        w-20
        h-20
        rounded-full
        bg-[#f5f5f5]
        flex
        items-center
        justify-center
        mx-auto
        mb-8
      "
      >

        <i
          className="
          ti ti-file-text
          text-[34px]
        "
        />

      </div>

      <h2
        className="
        text-3xl
        font-black
        tracking-[-0.05em]
        mb-4
      "
      >
        {title}
      </h2>

      <p
        className="
        text-lg
        text-gray-500
        leading-8
        max-w-[500px]
        mx-auto
      "
      >
        {description}
      </p>

    </div>

  );
}