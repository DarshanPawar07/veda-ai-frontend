const API_URL =
  `${process.env.NEXT_PUBLIC_API_URL}/api`;

export const getGeneratedPaper =
  async (id: string) => {

    const response =
      await fetch(
        `${API_URL}/generation/${id}`
      );

    return response.json();
  };