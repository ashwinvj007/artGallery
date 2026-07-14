export interface SubDivision {
  slug: string;
  label: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  buyerFocus: string;
  subDivisions?: SubDivision[];
}

export interface WorkItem {
  id: string;
  title: string;
  categoryId: string;
  client: string;
  turnaroundTime: string;
  credits: string;
  scale: string;
  materials: string;
  description: string;
  images: string[];
}
