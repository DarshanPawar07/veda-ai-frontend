
"use client";

import { useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

export default function HomePage() {

  const [
    title,
    setTitle,
  ] = useState("");

  const [
    instructions,
    setInstructions,
  ] = useState("");

  const [
    questions,
    setQuestions,
  ] = useState(5);

  const [
    marks,
    setMarks,
  ] = useState(25);

  const [
    loading,
    setLoading,
  ] = useState(false);

  const generatePaper =
    async () => {

      try {

        setLoading(true);

        const response =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/assignments`,
            {
              method: "POST",

              headers: {
                "Content-Type": "application/json",
              },

              body: JSON.stringify({
                title,
                instructions,
                totalQuestions: questions,
                totalMarks: marks,
              }),
            }
          );

        const data =
          await response.json();

        console.log(data);

        setTimeout(() => {

          window.location.href =
            `/assignments/${data.assignment._id}`;

        }, 2500);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  return (

    <DashboardLayout>

      <div
        
        className="
        flex
        flex-col
        items-center

        gap-6
        md:gap-8

        min-h-[120vh]

        md:translate-x-20
        md:translate-y-10
      "
      >

        {/* HERO */}

        <section
          style={{
            paddingTop: "20px",
            paddingBottom: "20px",
            paddingLeft: "25px",
            paddingRight: "25px",
          }}
          className="
          bg-black
          rounded-[28px]
          md:rounded-[36px]

          text-white
          overflow-hidden

          w-full
          max-w-[760px]

          text-center
        "
        >

          <div className="py-2">

            <p
              className="
              uppercase
              tracking-[0.3em]

              text-[10px]
              md:text-[11px]

              text-gray-400
              mb-4
            "
            >
              AI Powered Generation
            </p>

            <h1
              className="
              text-[28px]
              md:text-[42px]

              tracking-[-0.05em]
              font-black

              text-center
              leading-tight
            "
            >
              Generate beautiful assignments instantly.
            </h1>

          </div>

        </section>

        {/* FORM */}

        <section

          style={{
            paddingTop: "30px",
            paddingBottom: "30px",
            paddingLeft: "20px",
            paddingRight: "20px",
          }}

          className="
          md:[padding-left:60px]
          md:[padding-right:60px]

          bg-white
          rounded-[28px]
          md:rounded-[36px]

          border
          border-[#ececec]

          max-w-[760px]
          w-full

          shadow-sm
        "

        >

          {/* HEADER */}

          <div className="mb-10 text-center pt-4">

            <h2
              className="
              text-[24px]
              md:text-[30px]

              font-black
              tracking-[-0.05em]
              leading-[1.3]
              mb-3
            "
            >
              Create Assignment
            </h2>

            <p
              className="
              text-[#666]
              text-[14px]
              md:text-[16px]
            "
            >
              Generate AI Question Papers
            </p>

          </div>

          {/* FORM */}

          <div className="space-y-8">

            {/* TITLE */}

            <div>

              <label
                className="
                block
                text-[15px]
                font-semibold
                mb-4
                text-left
                pl-2
              "
              >
                Assignment Title
              </label>

              <input
                type="text"
                placeholder="Enter title"

                value={title}

                onChange={(e) =>
                  setTitle(e.target.value)
                }

                style={{
                  border: "2px solid black",
                }}

                className="
                w-full
                h-[58px]
                md:h-[62px]

                rounded-md
                bg-white

                px-5

                text-[15px]
                md:text-[16px]

                outline-none
                text-left
              "
              />

            </div>

            {/* INSTRUCTIONS */}

            <div>

              <label
                className="
                block
                text-[15px]
                font-semibold
                mb-4
                text-left
                pl-2
              "
              >
                Instructions
              </label>

              <textarea
                rows={5}
                placeholder="Enter instructions"

                value={instructions}

                onChange={(e) =>
                  setInstructions(e.target.value)
                }

                style={{
                  border: "2px solid black",
                }}

                className="
                w-full
                rounded-md
                bg-white

                px-5
                py-4

                text-[15px]
                md:text-[16px]

                outline-none
                resize-none
                text-left
              "
              />

            </div>

            {/* GRID */}

            <div
              className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
            "
            >

              {/* QUESTIONS */}

              <div>

                <label
                  className="
                  block
                  text-[15px]
                  font-semibold
                  mb-4
                  text-left
                  pl-2
                "
                >
                  Questions
                </label>

                <input
                  type="number"

                  value={questions}

                  onChange={(e) =>
                    setQuestions(
                      Number(e.target.value)
                    )
                  }

                  style={{
                    border: "2px solid black",
                  }}

                  className="
                  w-full
                  h-[58px]
                  md:h-[62px]

                  rounded-md
                  bg-white

                  px-5

                  text-[15px]
                  md:text-[16px]

                  outline-none
                  text-left
                "
                />

              </div>

              {/* MARKS */}

              <div>

                <label
                  className="
                  block
                  text-[15px]
                  font-semibold
                  mb-4
                  text-left
                  pl-2
                "
                >
                  Marks
                </label>

                <input
                  type="number"

                  value={marks}

                  onChange={(e) =>
                    setMarks(
                      Number(e.target.value)
                    )
                  }

                  style={{
                    border: "2px solid black",
                  }}

                  className="
                  w-full
                  h-[58px]
                  md:h-[62px]

                  rounded-md
                  bg-white

                  px-5

                  text-[15px]
                  md:text-[16px]

                  outline-none
                  text-left
                "
                />

              </div>

            </div>

            {/* BUTTON */}

            <div
              className="
              flex
              justify-center
            "
              style={{
                marginTop: "40px",
                marginBottom: "20px",
              }}
            >

              <button
                onClick={generatePaper}

                disabled={loading}

                className="
                w-full
                md:w-[320px]

                h-[62px]
                md:h-[68px]

                rounded-md
                bg-black
                text-white

                text-[16px]
                md:text-[18px]

                font-semibold
                hover:opacity-90
                transition
              "
              >

                {
                  loading
                    ? "Generating AI Paper..."
                    : "Generate Paper"
                }

              </button>

            </div>

          </div>

        </section>

      </div>

    </DashboardLayout>
  );
}

