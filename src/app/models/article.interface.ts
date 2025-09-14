export interface Article {
  id: number;
  title: string;
  category: string;
  author: string;
  imageUrl: string;
  excerpt: string;
  content?: string;
  date: Date;
  featured?: boolean;
}

