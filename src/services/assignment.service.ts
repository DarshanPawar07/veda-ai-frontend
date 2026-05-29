const API_URL =
  `${process.env.NEXT_PUBLIC_API_URL}/api`;

export const getAssignments =
  async () => {

    const response =
      await fetch(
        `${API_URL}/assignments`
      );

    return response.json();
  };

export const getAssignmentById =
  async (id: string) => {

    const response =
      await fetch(
        `${API_URL}/assignments/${id}`
      );

    return response.json();
  };

export const createAssignment =
  async (payload: any) => {

    const response =
      await fetch(
        `${API_URL}/assignments`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

    return response.json();
  };