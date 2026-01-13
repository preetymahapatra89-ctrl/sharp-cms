export interface Media {
  url: string;
  width?: number;
  height?: number;
  size: string;
  alternativeText: string;
  formats: {
    thumbnail: {
      url: string;
    };
  };
}

export interface BlogPosts {
  id: number;
  documentId: string;
  title: string;
  date: Date;
  slug: string;
  content: string;
  Photo?: Media;
  team_member: {
    name: string;
    documentId: string;
  };
  publishedAt: Date;
}
