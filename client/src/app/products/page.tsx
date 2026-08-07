

import AllProductsPage from "@/components/AllProductsPage";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "All Products | Hello Mart",
  description: "Browse all products for Hello Mart",
};

export default function Products() {
  return <AllProductsPage></AllProductsPage> ;
}