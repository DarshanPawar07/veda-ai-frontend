export interface Assignment {

  _id: string;

  title: string;

  instructions: string;

  totalQuestions: number;

  totalMarks: number;

  status: string;

  createdAt?: string;

  updatedAt?: string;
}