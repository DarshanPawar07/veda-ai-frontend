export interface Question {

  question: string;

  marks: number;
}

export interface Section {

  title: string;

  instruction: string;

  questions: Question[];
}

export interface GeneratedPaper {

  _id: string;

  assignmentId: string;

  sections: Section[];

  pdfUrl?: string;

  createdAt?: string;
}