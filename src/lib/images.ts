export interface Image {
  src: string;
  alt: string;
  title: string;
  aspect: number;
}

export const heroImage: Image = {
  src: "/images/thumb.jpg",
  alt: "Hero photograph",
  title: "Nature & Landscapes",
  aspect: 16 / 9,
};

export const galleryImages: Image[] = [
  {
    src: "/images/nature-01.jpg",
    alt: "Gallery photo 1",
    title: "Frame 01",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-02.jpg",
    alt: "Gallery photo 2",
    title: "Frame 02",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-03.jpg",
    alt: "Gallery photo 3",
    title: "Frame 03",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-04.jpg",
    alt: "Gallery photo 4",
    title: "Frame 04",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-05.jpg",
    alt: "Gallery photo 5",
    title: "Frame 05",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-06.jpg",
    alt: "Gallery photo 6",
    title: "Frame 06",
    aspect: 4 / 5,
  },
  {
    src: "/images/nature-07.jpg",
    alt: "Gallery photo 7",
    title: "Frame 07",
    aspect: 4 / 5,
  },
];
