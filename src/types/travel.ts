export type Destination = {
  _id: string;
  slug: string;
  name: string;
  region: string;
  category: string;
  description: string;
  longDescription: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  gallery: string[];
  highlights: string[];
};

export type TravelStyle = {
  title: string;
  description: string;
  image: string;
  icon: "mountain" | "waves" | "landmark";
};
