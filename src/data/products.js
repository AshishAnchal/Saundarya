export const categories = ["All products", "Face", "Body", "Hair"];

export const products = [
  {
    id: "daily-cleanser",
    name: "Daily Cleanser",
    category: "Face",
    size: "150 ml",
    price: 690,
    description: "A soft, everyday cleanse to start a routine at your own pace.",
    image:
      "https://images.unsplash.com/photo-1597931752949-98c74b5b159f?auto=format&fit=crop&w=1000&q=84",
    alt: "A white skincare bottle with a black pump on soft fabric",
    imagePosition: "50% 50%",
  },
  {
    id: "face-serum",
    name: "Everyday Serum",
    category: "Face",
    size: "30 ml",
    price: 890,
    description: "A considered layer for a simple, steady face-care ritual.",
    image:
      "https://images.unsplash.com/photo-1673482211560-01ce35700c24?auto=format&fit=crop&w=1000&q=84",
    alt: "A minimal white bottle on a blush pink background",
    imagePosition: "50% 50%",
  },
  {
    id: "body-wash",
    name: "Soft Body Wash",
    category: "Body",
    size: "200 ml",
    price: 740,
    description: "An easy reset for the shower, made for everyday body care.",
    image:
      "https://images.unsplash.com/photo-1673482192758-7d3ae2b716f3?auto=format&fit=crop&w=1000&q=84",
    alt: "A white bottle against a cool blue background",
    imagePosition: "50% 50%",
  },
  {
    id: "scalp-beard-oil",
    name: "Scalp & Beard Oil",
    category: "Hair",
    size: "50 ml",
    price: 850,
    description: "A few mindful drops for scalp and beard care.",
    image:
      "https://images.unsplash.com/photo-1613803745799-ba6c10aace85?auto=format&fit=crop&w=1000&q=84",
    alt: "A dark dropper bottle beside a white cream jar on a bright surface",
    imagePosition: "79% 52%",
  },
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
