export interface Media {
  url: string;
  width: number;
  height: number;
}

export interface Member {
  id: number;
  documentId: string;
  name: string;
  designation: string;
  publishedAt: Date;
  Bio: string;
  photo?: Media;
}
