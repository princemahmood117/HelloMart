"use client";

import { useEffect, useState } from "react";


import { api } from "@/lib/api";
import HeroSlider from "@/components/HeroSlider";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhatsAppButton from "@/components/WhatsAppButton";
import MarqueeSlider from "@/components/MarqueeSlider";
import Footer from "@/components/Footer";





export default function Home() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/products", { params: { limit: 5 } }).then((res) => setProducts(res.data.products));
  }, []);

  return (
    <main>
      <MarqueeSlider></MarqueeSlider>
      <WhatsAppButton />
      <HeroSlider />
      <FeaturedProducts products={products} />
      <Footer></Footer>
    </main>
  );
}