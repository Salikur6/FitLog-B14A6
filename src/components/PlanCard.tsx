"use client";

import Image from "next/image";
import Link from "next/link";
import { FiClock, FiStar, FiCheck, FiX } from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import { libraryDataTypes } from "./apiTypes";
import { usePlan } from "./productContext";

type Props = {
  item: libraryDataTypes;
  list: "today" | "saved";
};

const PlanCard = ({ item, list }: Props) => {

  const { add, remove } = usePlan();

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#15181D] border border-white/5 rounded-2xl p-4">

      {/* Image and information */}
      <div className="flex gap-4 items-center">

        <Image
          src={item.image}
          alt={item.name}
          width={160}
          height={90}
          className="w-20 h-20 sm:w-40 sm:h-[90px] rounded-xl object-cover"
        />

        <div>
          <h2 className="font-bold uppercase">
            {item.name}
          </h2>

          <p className="text-gray-400 text-sm">
            {item.equipment}
          </p>

          <div className="flex flex-wrap gap-3 text-xs mt-2">

            <p className="flex items-center gap-1">
              <FiClock className="text-[#C2F800]" />
              {item.duration} min
            </p>

            <p className="flex items-center gap-1">
              <FaFire className="text-[#C2F800]" />
              {item.caloriesBurned} kcal
            </p>

            <p className="flex items-center gap-1">
              <FiStar className="text-[#C2F800]" />
              {item.rating}
            </p>

          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 items-center">

        <Link
          href={`/workouts/${item.id}`}
          className="btn btn-sm btn-outline rounded-full"
        >
          View Details
        </Link>

        {list === "today" ? (

          <button
            onClick={() => remove(item.id, "today", true)}
            className="btn btn-sm bg-[#C2F800] text-black rounded-full border-0"
          >
            <FiCheck />
            Mark as Done
          </button>

        ) : (

          <button
            onClick={() => add(item, "today")}
            className="btn btn-sm bg-[#C2F800] text-black rounded-full border-0"
          >
            Add to Plan
          </button>

        )}

        <button
          onClick={() => remove(item.id, list)}
          aria-label={`Remove ${item.name}`}
          className="cursor-pointer text-gray-400 hover:text-red-500"
        >
          <FiX size={20} />
        </button>

      </div>

    </div>
  );
};

export default PlanCard;
