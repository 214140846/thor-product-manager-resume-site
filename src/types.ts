export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  results: string[];
  problem: string;
  solution: string;
}

export interface Skill {
  name: string;
  level: number;
  category: "Strategy" | "Design" | "Analytics" | "Leadership";
}

export interface Milestone {
  year: string;
  title: string;
  company: string;
  description: string;
}
