"use client";

import { useRouter } from "next/navigation";
import products from "../../data/products.json";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { motion } from "framer-motion";

export default function ProductsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 px-4 sm:px-6 lg:px-8">
      {/* ✅ Added pt-24 so it clears the navbar */}
      <h1 className="text-3xl font-bold text-center mb-10 text-slate-800">
        Our Products
      </h1>

      {/* ✅ Responsive grid: 1 col mobile, 2 col tablet, 3 col desktop */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <div
              className="cursor-pointer"
              onClick={() => router.push(`/products/${product.id}`)}
            >
              <Card className="shadow-md rounded-2xl hover:shadow-xl transition">
                <CardContent className="p-6 text-center space-y-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 sm:h-56 object-cover rounded-lg"
                  />
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-700">
                    {product.name}
                  </h2>
                  <p className="text-slate-600 line-clamp-2 text-sm sm:text-base">
                    {product.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
