/* export interface Service {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon: {
    size: string;
    alternativeText: string;
    width: number;
    height: number;
    url: string;
  };
} */

export interface Media {
  url: string;
  width?: number;
  height?: number;
  size: string;
  alternativeText: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  price?: number;
  slug: string;
  image?: Media;
  icon?: Media;
}
