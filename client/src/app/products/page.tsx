

import AllProductsPage from "@/components/AllProductsPage";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "All Products | Export Trade Shop",
  description: "Browse all products for Export Trade Shop",
};

export default function Products() {
  return <AllProductsPage></AllProductsPage> ;
}