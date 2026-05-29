"use client";

import {
  useEffect,
  useState,
} from "react";

import { useParams }
from "next/navigation";

import DashboardLayout
from "@/components/layout/DashboardLayout";

export default function AssignmentDetailsPage() {

  const params =
    useParams();

  const [
    assignment,
    setAssignment,
  ] = useState<any>(null);

  const [
    paper,
    setPaper,
  ] = useState<any>(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  useEffect(() => {

    if (!params?.id) return;

    const fetchAssignment =
      async () => {

        try {

          const response =
  await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/assignments/${params.id}`
  );

          const data =
            await response.json();

          setAssignment(
            data.assignment
          );

          setPaper(
            data.paper
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }
      };

    fetchAssignment();

  }, [params]);

  return (

    <DashboardLayout>

      <div
        className="
        flex
        flex-col
        items-center

        md:translate-x-20
        md:translate-y-10

        pb-20
      "
      >

        {
          loading ? (

            <div
              className="
              bg-white
              rounded-[28px]
              border
              p-10
              w-full
              max-w-[900px]
            "
            >
              Loading assignment...
            </div>

          ) : (

            <div
              className="
              bg-white
              rounded-[32px]
              border

              w-full
              max-w-[900px]

              flex
              flex-col
              gap-10
            "

              style={{
                paddingTop: "45px",
                paddingBottom: "45px",
                paddingLeft: "40px",
                paddingRight: "40px",
              }}
            >

              {/* HEADER */}

              <div>

                <p
                  className="
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-gray-500
                  mb-4
                "
                >
                  Assignment Details
                </p>

                <h1
                  className="
                  text-[34px]
                  md:text-5xl

                  font-black
                  tracking-[-0.05em]
                  mb-5
                "
                >
                  {assignment?.title}
                </h1>

                <p
                  className="
                  text-[15px]
                  md:text-lg

                  text-gray-600
                  leading-8
                "
                >
                  {assignment?.instructions}
                </p>

              </div>

              {/* STATS */}

              <div
                className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-5
              "
              >

                <div
                  className="
                  bg-[#fafafa]
                  rounded-[24px]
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
                    Questions
                  </p>

                  <h2
                    className="
                    text-4xl
                    font-black
                  "
                  >
                    {assignment?.totalQuestions}
                  </h2>

                </div>

                <div
                  className="
                  bg-[#fafafa]
                  rounded-[24px]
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
                    Total Marks
                  </p>

                  <h2
                    className="
                    text-4xl
                    font-black
                  "
                  >
                    {assignment?.totalMarks}
                  </h2>

                </div>

                <div
                  className="
                  bg-[#fafafa]
                  rounded-[24px]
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
                    Status
                  </p>

                  <h2
                    className="
                    text-2xl
                    font-bold
                    capitalize
                  "
                  >
                    {assignment?.status}
                  </h2>

                </div>

              </div>

              {/* PDF BUTTON */}

              {
                paper?.pdfUrl && (

                  <a
  href={`${process.env.NEXT_PUBLIC_API_URL}${paper.pdfUrl}`}
  target="_blank"

  className="
  bg-black
  text-white

  px-6
  py-4

  rounded-2xl

  font-semibold

  w-fit
"
  style={{
    color: "white",
    padding: "8px",
  }}
>
  View PDF
</a>

                )
              }

              {/* PAPER */}

              <div
                className="
                flex
                flex-col
                gap-10
              "
              >

                {
                  paper?.sections?.map(
                    (
                      section: any,
                      sectionIndex: number
                    ) => (

                      <div
                        key={sectionIndex}
                        className="
                        border
                        border-[#ececec]
                        rounded-[28px]
                      "

                        style={{
                          paddingTop: "30px",
                          paddingBottom: "30px",
                          paddingLeft: "28px",
                          paddingRight: "28px",
                        }}
                      >

                        {/* SECTION TITLE */}

                        <div className="mb-8">

                          <h2
                            className="
                            text-[28px]
                            font-black
                            tracking-[-0.05em]
                            mb-3
                          "
                          >
                            {section.title}
                          </h2>

                          <p
                            className="
                            text-gray-500
                          "
                          >
                            {section.instruction}
                          </p>

                        </div>

                        {/* QUESTIONS */}

                        <div
                          className="
                          flex
                          flex-col
                          gap-5
                        "
                        >

                          {
                            section.questions.map(
                              (
                                question: any,
                                questionIndex: number
                              ) => (

                                <div
                                  key={questionIndex}
                                  className="
                                  bg-[#fafafa]
                                  rounded-[22px]
                                "

                                  style={{
                                    paddingTop: "22px",
                                    paddingBottom: "22px",
                                    paddingLeft: "22px",
                                    paddingRight: "22px",
                                  }}
                                >

                                  <div
                                    className="
                                    flex
                                    flex-col
                                    md:flex-row

                                    md:items-start
                                    md:justify-between

                                    gap-4
                                  "
                                  >

                                    <div>

                                      <p
                                        className="
                                        text-[18px]
                                        font-semibold
                                        leading-8
                                        mb-3
                                      "
                                      >
                                        Q{questionIndex + 1}.
                                        {" "}
                                        {question.question}
                                      </p>

                                      <p
                                        className="
                                        text-sm
                                        text-gray-500
                                      "
                                      >
                                        Difficulty:
                                        {" "}
                                        {question.difficulty}
                                      </p>

                                    </div>

                                    <div
                                      className="
                                      bg-black
                                      text-white

                                      px-4
                                      py-2

                                      rounded-full

                                      text-sm
                                      font-semibold

                                      whitespace-nowrap

                                      self-start
                                    "
                                    >
                                      {question.marks}
                                      {" "}
                                      Marks
                                    </div>

                                  </div>

                                </div>

                              )
                            )
                          }

                        </div>

                      </div>

                    )
                  )
                }

              </div>

            </div>

          )
        }

      </div>

    </DashboardLayout>
  );
}