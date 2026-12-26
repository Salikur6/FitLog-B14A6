import Banner from "@/components/Banner";
import LibraryProduct from "@/components/LibraryProduct";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>

      <Banner />

      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center gap-4 py-24">

            <span className="loading loading-spinner loading-xl text-[#C2F800]"></span>

            <p className="text-gray-400">
              Loading workouts…
            </p>

          </div>
        }
      >
        <LibraryProduct />
      </Suspense>

    </div>
  );
}