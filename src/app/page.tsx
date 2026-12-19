import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";

export interface Product {
  name: string;
  price: number;
  description: string;
  inStock: boolean;
  category: string;
  imageUrl: string;
}

export const products: Product[] = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    description:
      "Over-ear Bluetooth headphones with 30-hour battery life and active noise cancellation.",
    inStock: true,
    category: "Electronics",
    imageUrl:
      "/images/image1.png",
  },
  {
    name: "Ergonomic Mesh Office Chair",
    price: 320.0,
    description:
      "Adjustable lumbar support chair with breathable mesh back and 4D armrests.",
    inStock: true,
    category: "Furniture",
    imageUrl:
      "/images/image1.png",
  },
  {
    name: "Stainless Steel Pour-Over Kettle",
    price: 54.5,
    description:
      "Gooseneck kettle with built-in thermometer for precise coffee brewing.",
    inStock: false,
    category: "Kitchen",
    imageUrl:
      "/images/image1.png",
  },
  {
    name: "Mechanical Gaming Keyboard",
    price: 129.0,
    description:
      "Compact 75% layout keyboard with hot-swappable tactile switches and RGB backlighting.",
    inStock: true,
    category: "Electronics",
    imageUrl:
      "/images/image1.png",
  },
  {
    name: "Organic Cotton Crewneck T-Shirt",
    price: 28.0,
    description:
      "Heavyweight, pre-shrunk everyday tee made from 100% organic cotton.",
    inStock: false,
    category: "Apparel",
    imageUrl:
      "/images/image1.png",
  },
];

export default function Home() {
  return (
    <div className="bg-white space-y-4 h-screen" >
      <Navbar />
      <div className="grid gap-4 grid-cols-4" >
      {products.map(({ name, description, price, inStock, category,imageUrl },i) => (
        <ProductCard
        key={i}
          name={name}
          description={description}
          price={price}
          inStock={inStock}
          category={category}
          imageUrl={imageUrl}
        />
      ))}
      </div>
    </div>
  );
}
