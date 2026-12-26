"use client";

import { FiBookmark, FiCalendar } from "react-icons/fi";
import { usePlan } from "./productContext";
import { libraryDataTypes } from "./apiTypes";

const WorkoutButtons = ({
  workout,
}: {
  workout: libraryDataTypes;
}) => {

  const { add, loading } = usePlan();

  return (
    <div className="flex flex-wrap gap-3 mt-8">

      <button
        disabled={loading}
        onClick={() => add(workout, "today")}
        className="btn bg-[#C2F800] text-black rounded-xl border-0"
      >
        <FiCalendar />
        Add to today&apos;s plan
      </button>

      <button
        disabled={loading}
        onClick={() => add(workout, "saved")}
        className="btn btn-outline text-white rounded-xl"
      >
        <FiBookmark />
        Save for later
      </button>

    </div>
  );
};

export default WorkoutButtons;