"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RecentAssignments() {

  const [
    assignments,
    setAssignments,
  ] = useState<any[]>([]);

  useEffect(() => {

    const fetchAssignments =
      async () => {

        try {

          const response =
            await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/api/assignments`
            );

          const data =
            await response.json();

          setAssignments(
            data.assignments || []
          );

        } catch (error) {

          console.log(error);

        }
      };

    fetchAssignments();

  }, []);

  return (

    <section
      className="
      bg-white
      rounded-[36px]
      border
      p-8
      h-full
    "
    >

      <div
        className="
        flex
        items-center
        justify-between
        mb-8
      "
      >

        <div>

          <p
            className="
            uppercase
            text-sm
            tracking-[0.28em]
            text-gray-500
            mb-4
          "
          >
            Assignments
          </p>

          <h2
            className="
            text-4xl
            font-black
            tracking-[-0.05em]
          "
          >
            Recent Papers
          </h2>

        </div>

      </div>

      <div
        className="
        flex
        flex-col
        gap-5
      "
      >

        {
          assignments.map(
            (assignment) => (

              <a
                key={assignment._id}
                href={`/assignments/${assignment._id}`}
                className="
                border
                rounded-[24px]
                p-6
                hover:bg-[#fafafa]
                transition
              "
              >

                <div
                  className="
                  flex
                  items-start
                  justify-between
                  gap-4
                  mb-5
                "
                >

                  <h3
                    className="
                    text-xl
                    font-bold
                    leading-8
                  "
                  >
                    {assignment.title}
                  </h3>

                  <span
                    className="
                    bg-black
                    text-white
                    px-3
                    py-2
                    rounded-full
                    text-sm
                    whitespace-nowrap
                  "
                  >
                    {assignment.totalMarks}
                    {" "}
                    Marks
                  </span>

                </div>

                <p
                  className="
                  text-gray-500
                  leading-7
                  mb-5
                "
                >
                  {assignment.instructions}
                </p>

                <div
                  className="
                  flex
                  items-center
                  justify-between
                "
                >

                  <p
                    className="
                    text-sm
                    text-gray-400
                  "
                  >
                    {assignment.totalQuestions}
                    {" "}
                    Questions
                  </p>

                  <p
                    className="
                    text-sm
                    font-semibold
                    capitalize
                  "
                  >
                    {assignment.status}
                  </p>

                </div>

              </a>

            )
          )
        }

      </div>

    </section>
  );
}