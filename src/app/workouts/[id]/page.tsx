import { LibraryDetailsData } from '@/components/api';
import WorkoutButtons from '@/components/WorkoutButtons';
import Image from 'next/image';
import React from 'react';

const workoutDetailsPage = async({params}:{params: Promise<{id:string}>}) => {

    const {id} = await params;

    const detailsData= await LibraryDetailsData({id:Number(id)})
    console.log(detailsData)
    return (
       
  <div className="min-h-screen bg-[#0E0F13] text-white">
    <div className="max-w-2xl mx-auto px-5 py-10">

      {/* Workout Image */}
      <div className="relative w-full h-75 mb-6">
        <Image
          src={detailsData.image}
          alt={detailsData.name}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          className="object-cover rounded-xl"
        />
      </div>

      {/* Workout Information */}
      <div>
        <h1 className="text-3xl font-extrabold uppercase tracking-tight">
          {detailsData.name}
        </h1>

        <p className="text-[#888D98] text-sm leading-6 mt-2">
          {detailsData.description}
        </p>

        <div className="flex gap-2 mt-4">
            {detailsData.muscleGroups.map((muscle:string, i:number) => <span key={i} className="bg-[#C2F800] text-black text-xs font-bold px-4 py-1 rounded-full">
            {muscle}
          </span>) }
          

        </div>
      </div>

      {/* Workout Details */}
      <div className="bg-[#161922] rounded-xl mt-6 divide-y divide-[#222630]">

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Equipment
          </h4>
          <p className="text-sm">{detailsData.equipment}</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Difficulty
          </h4>
          <p className="text-sm">{detailsData.difficulty}</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Sets
          </h4>
          <p className="text-sm">{detailsData.sets}</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Reps
          </h4>
          <p className="text-sm">{detailsData.reps}</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Duration
          </h4>
          <p className="text-sm">{detailsData.duration} min</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Calories
          </h4>
          <p className="text-sm">{detailsData.caloriesBurned} kcal</p>
        </div>

        <div className="flex justify-between items-center px-5 py-4">
          <h4 className="text-[#A0A5B1] text-xs font-semibold uppercase tracking-wider">
            Rating
          </h4>
          <p className="text-sm">{detailsData.rating}</p>
        </div>

      </div>

      {/* Instructions */}
      <div className="mt-8">
        <h3 className="text-base font-bold uppercase tracking-wider">
          Instructions
        </h3>

        <ol className="list-decimal pl-5 mt-4 space-y-3 text-sm text-[#C4C7CE] leading-6">

            {detailsData.instructions.map((instruc: string, i:number) => <li key={i} className="pl-1">{instruc}
          </li>)}
         
        </ol>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-4 mt-8">


<WorkoutButtons workout={detailsData} />

      </div>
    </div>
  </div>
);
};

export default workoutDetailsPage;