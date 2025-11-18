export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  thumbnail: string;
  alt: string;
  year?: number;
  type?: string;
}
