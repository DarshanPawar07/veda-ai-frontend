"use client";

import { useState } from "react";

export default function CreateAssignmentForm() {

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: "",
      instructions: "",
      totalQuestions: "",
      totalMarks: "",
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >
  ) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      try {

        setLoading(true);

        const response =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/assignments`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                title:
                  formData.title,
                instructions:
                  formData.instructions,
                totalQuestions:
                  Number(
                    formData.totalQuestions
                  ),
                totalMarks:
                  Number(
                    formData.totalMarks
                  ),
              }),
            }
          );

        const data =
          await response.json();

        console.log(data);

        if (data.success) {

          alert(
            "Paper generated successfully."
          );

          window.location.reload();

        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  return (

    <section
      className="
      bg-white
      rounded-[36px]
      border
      p-10
     
    "
    >

      <div className="mb-10">

        <p
          className="
          uppercase
          text-sm
          tracking-[0.28em]
          text-gray-500
          mb-5
        "
        >
          Create Assignment
        </p>

        <h2
          className="
          text-[46px]
          font-black
          tracking-[-0.06em]
          mb-5
        "
        >
          Generate AI Question Papers
        </h2>

      </div>

      <form
        onSubmit={handleSubmit}
        className="
        flex
        flex-col
        gap-7
      "
      >

        <input
          type="text"
          name="title"
          placeholder="Assignment Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="
          h-[72px]
          bg-[#f7f7f7]
          rounded-2xl
          px-6
          text-lg
        "
        />

        <textarea
          rows={6}
          name="instructions"
          placeholder="Instructions"
          value={formData.instructions}
          onChange={handleChange}
          required
          className="
          bg-[#f7f7f7]
          rounded-2xl
          px-6
          py-5
          text-lg
          resize-none
        "
        />

        <div
          className="
          grid
          grid-cols-2
          gap-5
        "
        >

          <input
            type="number"
            name="totalQuestions"
            placeholder="Questions"
            value={
              formData.totalQuestions
            }
            onChange={handleChange}
            required
            className="
            h-[72px]
            bg-[#f7f7f7]
            rounded-2xl
            px-6
            text-lg
          "
          />

          <input
            type="number"
            name="totalMarks"
            placeholder="Marks"
            value={
              formData.totalMarks
            }
            onChange={handleChange}
            required
            className="
            h-[72px]
            bg-[#f7f7f7]
            rounded-2xl
            px-6
            text-lg
          "
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className="
          h-[76px]
          rounded-2xl
          bg-black
          text-white
          text-lg
          font-semibold
        "
        >
          {
            loading
              ? "Generating..."
              : "Generate Paper"
          }
        </button>

      </form>

    </section>
  );
}