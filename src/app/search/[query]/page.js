"use client";

import { useParams, useRouter } from "next/navigation";
import products from "../../../data/products.json";
import { Card, CardContent } from "../../../components/ui/card";
import { motion } from "framer-motion";

export default function SearchPage() {
  const { query } = useParams();
  const decodedQuery = decodeURIComponent(query);
  const router = useRouter();

  // Filter products based on name, category, or description
  const results = products.filter((product) =>
    product.name.toLowerCase().includes(decodedQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(decodedQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(decodedQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-center mb-10 text-slate-800">
        Searching <span className="text-slate-600">“{decodedQuery}”</span>
      </h1>

      {results.length === 0 ? (
        <p className="text-center text-slate-600">
          No products found for “{decodedQuery}”.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {results.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* ✅ Make the card clickable */}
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
      )}
    </main>
  );
}
