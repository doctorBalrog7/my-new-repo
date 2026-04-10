import type { InspirationalImage } from "../models/inspirationalImage";

export const inspirationalImages: InspirationalImage[] = [
  {
    id: "1",
    url: "https://images.pexels.com/photos/34563722/pexels-photo-34563722/free-photo-of-red-cricket-ball-on-lush-green-grass-field.png",
    altText: "Cricket ball on field"
  },
  {
    id: "2",
    url: "https://images.pexels.com/photos/12757100/pexels-photo-12757100.png",
    altText: "Soccer ball on field"
  }
]

export const getRandomInspirationalImage = (): InspirationalImage => {
  const randomIndex = Math.floor(Math.random() * inspirationalImages.length);
  return inspirationalImages[randomIndex];
}