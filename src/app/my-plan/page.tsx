"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { usePlan } from "@/components/productContext";
import PlanCard from "@/components/PlanCard";

const MyPlan = () => {

  const { plan, loading } = usePlan();

  const searchParams = useSearchParams();

  const list =
    searchParams.get("tab") === "saved" ? "saved" : "today";

  const [sort, setSort] = useState("duration");

  // Total minutes
  const minutes = plan.today.reduce(
    (total, item) => total + item.duration,
    0
  );

  // Total calories
  const calories = plan.today.reduce(
    (total, item) => total + item.caloriesBurned,
    0
  );

  // Sorting
  const workouts = [...plan[list]];

  if (sort === "duration") {
    workouts.sort((a, b) => a.duration - b.duration);
  }

  if (sort === "calories") {
    workouts.sort((a, b) => b.caloriesBurned - a.caloriesBurned);
  }

  if (sort === "rating") {
    workouts.sort((a, b) => b.rating - a.rating);
  }

  const active =
    "bg-[#252A34] text-white font-bold rounded-lg px-4 py-2";

  const inactive =
    "text-gray-400 px-4 py-2";

  return (
    <div className="bg-[#0E0F13] text-white min-h-[75vh]">

      <div className="container mx-auto px-4 py-10">

        {/* Title */}
        <h1 className="text-3xl font-extrabold">
          MY PLAN
        </h1>

        <p className="text-gray-400 mt-2">
          Cap of five lifts for today. Finish them, then load more.
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 bg-[#15181D] rounded-2xl border border-white/5 divide-x divide-white/10 py-7 my-7">

          <div className="pl-4 md:pl-8">
            <p className="text-gray-400 text-sm">
              Exercises
            </p>
            <h2 className="text-3xl font-bold text-[#C2F800] mt-2">
              {plan.today.length}
            </h2>
          </div>

          <div className="pl-4 md:pl-8">
            <p className="text-gray-400 text-sm">
              Minutes
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {minutes}
            </h2>
          </div>

          <div className="pl-4 md:pl-8">
            <p className="text-gray-400 text-sm">
              Calories
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {calories}
            </h2>
          </div>

        </div>

        {/* Tabs and sorting */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

          <div className="flex bg-[#15181D] rounded-xl p-1 text-sm">

            <Link
              href="/my-plan"
              scroll={false}
              className={list === "today" ? active : inactive}
            >
              Today&apos;s Plan
            </Link>

            <Link
              href="/my-plan?tab=saved"
              scroll={false}
              className={list === "saved" ? active : inactive}
            >
              Saved
            </Link>

          </div>

          <label className="text-sm text-gray-400">
            Sort By

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-[#15181D] text-white p-2 ml-2 rounded-lg"
            >
              <option value="duration">Duration</option>
              <option value="calories">Calories</option>
              <option value="rating">Rating</option>
            </select>

          </label>

        </div>

        {/* Loading */}
        {loading ? (

          <p className="text-center py-10">
            Loading workouts…
          </p>

        ) : workouts.length === 0 ? (

          // Empty state
          <div className="text-center bg-[#15181D] rounded-2xl py-14 px-4">

            <h2 className="font-bold text-2xl">
              NOTHING HERE YET
            </h2>

            <p className="text-gray-400 my-4">
              Browse the library and add a lift to get today moving.
            </p>

            <Link
              href="/"
              className="btn bg-[#C2F800] text-black rounded-full border-0"
            >
              Go to workouts
            </Link>

          </div>

        ) : (

          // Workout cards
          <div className="grid gap-4">

            {workouts.map((item) => (
              <PlanCard
                key={item.id}
                item={item}
                list={list}
              />
            ))}

          </div>

        )}

      </div>
    </div>
  );
};

const MyPlanPage = () => {
  return (
    <Suspense fallback={<p>Loading workouts…</p>}>
      <MyPlan />
    </Suspense>
  );
};

export default MyPlanPage;