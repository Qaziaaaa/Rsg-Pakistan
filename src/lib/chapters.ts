export interface UniversityChapter {
  university: string;
  fullName: string;
  city: string;
  focus: string;
  image: string;
}

export const UNIVERSITY_CHAPTERS: UniversityChapter[] = [
  {
    university: "NUST",
    fullName: "National University of Sciences & Technology",
    city: "Islamabad",
    focus: "Computational Biology & Genomics Chapter",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Nust.jpg",
  },
  {
    university: "COMSATS",
    fullName: "COMSATS University Islamabad",
    city: "Islamabad",
    focus: "Bioinformatics & Data Science Hub",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e3/COMSATS_Institute_Of_Information_Technology_Lahore.jpg",
  },
  {
    university: "Quaid-e-Azam University",
    fullName: "Quaid-e-Azam University (QAU)",
    city: "Islamabad",
    focus: "Molecular & Systems Biology Outreach",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/49/Quaid-e-Azam_University_Islamabad.jpg",
  },
  {
    university: "Sargodha University",
    fullName: "University of Sargodha",
    city: "Sargodha",
    focus: "Life Sciences & Computational Training",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8e/University_of_Sargodha.jpg",
  },
  {
    university: "University of Peshawar",
    fullName: "University of Peshawar",
    city: "Peshawar",
    focus: "KPK Regional Student Wing",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/University_of_Peshawar.jpg",
  },
];
