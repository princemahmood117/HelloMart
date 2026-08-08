
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import OrderModal from "@/components/OrderModal";
import ImageMagnifier from "@/components/ImageMagnifier";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [mainImg, setMainImg] = useState("");
  const [qty, setQty] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
      setMainImg(res.data.images[0]);
    });
  }, [id]);

  if (!product) return null;

  return (
    <div className="container max-w-7xl mx-auto px-3 py-10 grid md:grid-cols-2 gap-10">
      <div>        
        <ImageMagnifier src={mainImg} alt={product.name} />

        <div className="flex gap-1 md:gap-3 mt-4 ml-6 md:ml-20 lg:ml-34">
          {product.images.slice(0, 4).map((img: string) => (
            <button
              key={img}
              onClick={() => setMainImg(img)}
              className="relative w-20.5 h-20.5 rounded-lg overflow-hidden shadow-md bg-gray-50 cursor-pointer"
            >
              <Image src={img} alt="sub" fill className="object-contain" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-sm text-gray-500">ID: {product.id}</p>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-sm text-gray-500">Brand: {product.brand}</p>

        <div className="flex items-center gap-4">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-8 h-8 border rounded-full">-</button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="w-8 h-8 border rounded-full">+</button>
        </div>

        <div className="space-y-1">
          <p className="text-lg text-gray-400 line-through">৳{(product.price * qty).toFixed(2)}</p>
          <p className="text-2xl font-bold">৳{(product.offerPrice * qty).toFixed(2)}</p>
        </div>

        <p className="text-sm text-gray-500">Net Weight: {product.netWeight}</p>

        <ul className="list-disc pl-5 text-sm text-gray-600">
          {product.benefits.map((b: string, i: number) => <li key={i}>{b}</li>)}
        </ul>

        <button
          onClick={() => (user ? setShowModal(true) : (window.location.href = "/login"))}
          className="w-full bg-linear-to-r from-gray-800 to-red-700 hover:from-red-900 hover:to-black transition duration-300 cursor-pointer text-white py-3 rounded-full font-medium"
        >
          Order Now
        </button>
      </div>

      {showModal && (
        <OrderModal product={{ ...product, price: product.offerPrice }} qty={qty} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}