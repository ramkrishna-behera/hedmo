"use client";

import { useRouter } from "next/navigation";
import { Button } from "../components/ui/button";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
      style={{
        backgroundImage: "url('/images/organic.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Optional overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-5xl font-bold text-white mb-6">
          Welcome to Hedamo
        </h1>
        <p className="text-lg text-white/90 mb-8">
          Discover Hedamo’s natural and organic products crafted for wellness,
          taste, and sustainability.
        </p>
        <Button
          className="rounded-xl text-lg px-6 py-3"
          onClick={() => router.push("/products")}
        >
          Know More
        </Button>
      </div>
    </main>
  );
}
