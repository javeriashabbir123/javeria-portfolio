"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackToDoorsButton({ slug }: { slug: string }) {
  const router = useRouter();

  const handleBack = () => {
    sessionStorage.setItem("closingServiceSlug", slug);
    router.push("/#work");
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="fixed bottom-16 left-6 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-neutral-900/90 text-white dark:bg-white/95 dark:text-neutral-950 text-xs sm:text-sm font-medium shadow-lg backdrop-blur-md hover:opacity-90 transition cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to the doors</span>
    </button>
  );
}