export default function StatsCards() {

  const stats = [
    {
      label: "Assignments",
      value: "24",
    },
    {
      label: "Generated",
      value: "18",
    },
    {
      label: "Downloads",
      value: "52",
    },
  ];

  return (

    <div
      className="
      grid
      grid-cols-3
      gap-5
    "
    >

      {
        stats.map((item) => (

          <div
            key={item.label}
            className="
            bg-white
            border
            rounded-[28px]
            p-7
          "
          >

            <p
              className="
              text-sm
              text-gray-500
              mb-4
            "
            >
              {item.label}
            </p>

            <h2
              className="
              text-5xl
              font-black
              tracking-[-0.05em]
            "
            >
              {item.value}
            </h2>

          </div>

        ))
      }

    </div>
  );
}