"use client";

import { useParams, useRouter } from "next/navigation";
import products from "../../../data/products.json";
import { Card, CardContent } from "../../../components/ui/card";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="p-8 text-red-500">Product not found</p>;

  // ✅ Nutrition values relative to max
  const nutritionValues = Object.entries(product.nutrition);
  const maxValue = Math.max(
    ...nutritionValues.map(([k, v]) =>
      typeof v === "string" ? parseFloat(v) : v
    )
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 pt-28">
      <div className="max-w-5xl mx-auto">
        {/* ✅ Title inside card */}
        <Card className="rounded-2xl bg-white/60 backdrop-blur-md shadow-lg border border-white/20 mb-8">
          <CardContent className="p-6">
            <h2 className="text-3xl font-bold text-slate-800 text-center">
              {product.name}
            </h2>
          </CardContent>
        </Card>

        {/* ✅ Image with category tag */}
        <div className="relative mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover rounded-2xl shadow-lg"
          />
          <span className="absolute top-3 left-3 px-4 py-1 text-sm font-semibold rounded-full bg-white/40 backdrop-blur-md text-slate-800 shadow border border-white/20">
            {product.category}
          </span>
        </div>

        {/* ✅ Description under image */}
        <Card className="rounded-2xl bg-white/40 backdrop-blur-md shadow-lg border border-white/20 mb-8">
          <CardContent className="p-4">
            <p className="text-slate-700">{product.description}</p>
          </CardContent>
        </Card>

        {/* ✅ Masonry layout for detail cards */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {/* --- Features Card --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="break-inside-avoid"
          >
            <Card className="rounded-2xl bg-white/40 backdrop-blur-md shadow-lg border border-white/20 hover:shadow-xl transition">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-slate-700">
                  Features
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((f, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-sm font-medium bg-white/30 backdrop-blur-md shadow border border-white/20"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* --- Nutrition Card --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="break-inside-avoid"
          >
            <Card className="rounded-2xl bg-white/40 backdrop-blur-md shadow-lg border border-white/20 hover:shadow-xl transition">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-slate-700">
                  Nutrition
                </h3>
                <div className="space-y-3">
                  {nutritionValues.map(([k, v], i) => {
                    const val = typeof v === "string" ? parseFloat(v) : v;
                    const percentage = Math.round((val / maxValue) * 100);
                    return (
                      <div key={i}>
                        <div className="flex justify-between text-sm text-slate-600 mb-1">
                          <span className="capitalize">{k}</span>
                          <span>{v}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-400 to-amber-600"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* --- Traceability Card --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="break-inside-avoid"
          >
            <Card className="rounded-2xl bg-white/40 backdrop-blur-md shadow-lg border border-white/20 hover:shadow-xl transition">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-slate-700">
                  Traceability
                </h3>
                <div className="text-slate-600">
                  <p>🌍 Origin: {product.traceability.origin}</p>
                  <p>📅 Harvest Date: {product.traceability.harvestDate}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* --- Reviews Card --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="break-inside-avoid"
          >
            <Card className="rounded-2xl bg-white/40 backdrop-blur-md shadow-lg border border-white/20 hover:shadow-xl transition">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-slate-700">Reviews</h3>
                <div className="space-y-3">
                  {product.reviews.map((r, i) => {
                    const filled = Math.floor(r.rating);
                    const half = r.rating % 1 !== 0;
                    return (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white/30 backdrop-blur-md shadow"
                      >
                        <p className="font-semibold text-slate-800">{r.user}</p>
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              size={18}
                              className={
                                idx < filled
                                  ? "fill-amber-500"
                                  : half && idx === filled
                                  ? "fill-amber-300"
                                  : "text-slate-300"
                              }
                            />
                          ))}
                          <span className="ml-2 text-sm text-slate-600">
                            {r.rating}/5
                          </span>
                        </div>
                        <p className="text-slate-600">{r.comment}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
