export interface ReqProjectCreate {
  thumbnail?: string;
  name: string;
  slug: string;
  shortDescription?: string;
  htmlContent?: string;
  startDate?: string;
  endDate?: string;
  categoryId: number;
}
