export interface HardSkill {
  name: string;
  score: number;
}

export interface Project {
  title: string;
  tech_stack: string[];
}

export interface Engineer {
  id: string;
  category: string;
  name: string;
  role: string;
  experience_years: number;
  status: string;
  profile_image: string;
  summary: string;
  hard_skills: HardSkill[];
  projects: Project[];
  hourly_rate?: number;
  monthly_rate?: number;
  // Timeline用の日付（UI表示用、モックデータ）
  startDate?: Date;
  endDate?: Date;
}

