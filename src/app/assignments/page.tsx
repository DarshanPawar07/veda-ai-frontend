"use client";

import {
  useEffect,
  useState,
} from "react";

import Link
from "next/link";

import DashboardLayout
from "@/components/layout/DashboardLayout";

export default function AssignmentsPage() {

  const [
    assignments,
    setAssignments,
  ] = useState<any[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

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

        } finally {

          setLoading(false);

        }
      };

    fetchAssignments();

  }, []);

  return (

    <DashboardLayout>

      <div
        className="
        flex
        flex-col
        items-center

        gap-6

        md:translate-x-20
        md:translate-y-10

        pb-20
      "
      >

        {/* HEADER */}

        <div
          className="
          text-center
          mb-2
        "
        >

          <p
            className="
            text-[11px]
            uppercase
            tracking-[0.28em]
            text-gray-500
            mb-4
          "
          >
            Assignment History
          </p>

          <h1
            className="
            text-[34px]
            md:text-[52px]

            font-black
            tracking-[-0.07em]
            leading-none
          "
          >
            Recent Papers
          </h1>

        </div>

        {/* LIST */}

        {
          loading ? (

            <div
              className="
              bg-white
              rounded-[28px]
              border
              border-[#ececec]

              p-8

              text-center

              w-full
              max-w-[760px]
            "
            >
              Loading papers...
            </div>

          ) : (

            <div
              className="
              flex
              flex-col
              gap-4

              w-full
              max-w-[760px]
            "
            >

              {
                assignments.map(
                  (assignment) => (

                    <Link
                      key={assignment._id}
                      href={`/assignments/${assignment._id}`}

                      style={{
                        paddingTop: "32px",
                        paddingBottom: "32px",
                        paddingLeft: "30px",
                        paddingRight: "30px",
                      }}

                      className="
                      bg-white

                      border
                      border-[#ececec]

                      rounded-[26px]

                      hover:translate-y-[-2px]
                      hover:shadow-md

                      transition
                      block
                    "
                    >

                      <div
                        className="
                        flex
                        flex-col
                        md:flex-row

                        md:items-start
                        md:justify-between

                        gap-4

                        mb-4
                      "
                      >

                        <div>

                          <h2
                            className="
                            text-[22px]
                            md:text-[26px]

                            font-black
                            tracking-[-0.05em]

                            mb-2
                          "
                          >
                            {assignment.title}
                          </h2>

                          <p
                            className="
                            text-gray-500

                            leading-7

                            text-[14px]
                            md:text-[15px]

                            max-w-[560px]
                          "
                          >
                            {
                              assignment.instructions
                            }
                          </p>

                        </div>

                        <div
                          className="
                          bg-black
                          text-white

                          px-4
                          py-2

                          rounded-full

                          text-[13px]
                          font-semibold

                          whitespace-nowrap

                          self-start
                        "
                        >
                          {
                            assignment.totalMarks
                          }
                          {" "}
                          Marks
                        </div>

                      </div>

                      <div
                        className="
                        flex
                        items-center
                        gap-6

                        text-[13px]

                        text-gray-500
                      "
                      >

                        <p>
                          {
                            assignment.totalQuestions
                          }
                          {" "}
                          Questions
                        </p>

                        <p
                          className="
                          capitalize
                          font-semibold
                        "
                        >
                          {
                            assignment.status
                          }
                        </p>

                      </div>

                    </Link>

                  )
                )
              }

            </div>

          )
        }

      </div>

    </DashboardLayout>
  );
}