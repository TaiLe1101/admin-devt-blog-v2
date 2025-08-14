import type { ProjectCategory } from "~/types/ProjectCategory";

export interface Project {
  id: number;
  thumbnail: string | null;
  name: string;
  slug: string;
  shortDescription: string | null;
  htmlContent: string | null;
  startDate: string | null;
  endDate: string | null;
  categoryId: string | null;
  category: ProjectCategory | null;
  createdAt: Date;
  updatedAt: Date;
}
