export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categoryLabel: string;
  date: string;
  readTime: string;
  image: string;
  author: Author;
  featured: boolean;
}