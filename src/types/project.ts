export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  thumbnails: string[];
  alt: string;
  year?: number;
  type?: string;
}
