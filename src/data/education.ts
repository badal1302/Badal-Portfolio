export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  date: string;
  gpa: string;
  ref: string;
}

export const education: EducationItem[] = [
  {
    id: "uta",
    institution: "University of Texas at Arlington",
    degree: "Master of Science",
    field: "Computer Science",
    date: "May 2024",
    gpa: "3.65 / 4.00",
    ref: "EDU-MS-2024",
  },
  {
    id: "gtu",
    institution: "Gujarat Technological University",
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    date: "May 2021",
    gpa: "3.73 / 4.00",
    ref: "EDU-BE-2021",
  },
];
