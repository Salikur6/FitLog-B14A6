import Image from 'next/image';
import React from 'react';
import { BiStar } from 'react-icons/bi';
import { BsClock } from 'react-icons/bs';
import { GiHeartburn } from 'react-icons/gi';
import banner from '@/assets/banner.png'
import { libraryDataTypes } from './apiTypes';
import Link from 'next/link';


interface IProductData {
    data: libraryDataTypes
}


const ProductCards = ({data}:IProductData) => {
    console.log(data)
    return (
        <Link href={`/workouts/${data.id}`} className='border border-[#9CA3AF] rounded-3xl cursor-pointer'>
            <div>
                <Image src={data.image} width={0} sizes='100vw' height={0} className='rounded-3xl h-60 w-full object-cover' alt={data.description}></Image>
            </div>

            <div className='p-6 space-y-4'>
                <div className='my-4'>

{data.muscleGroups.map((muscle, i)=>  <span key={i} className='text-black bg-[#C2F800] font-bold p-1 rounded-2xl mr-2'>{muscle}</span>)}

                   
                </div>


                <div>
                    <h4>
                        {data.name}
                    </h4>
                    <p className='text-[#9CA3AF]'>
                        {data.equipment}
                    </p>
                </div>

<hr  className='text-[#9CA3AF]'/>
                <div className='flex gap-4'>
                    <p className='flex gap-2 items-center font-medium text-[#9CA3AF]'>
                        <BsClock /> {data.duration} min
                    </p>

                    <p className='flex gap-2 items-center font-medium text-[#9CA3AF]'><GiHeartburn />  {data.caloriesBurned} Kcal</p>

                    <p className='flex gap-2 items-center font-medium text-[#9CA3AF]'>
                        <BiStar /> {data.rating}
                    </p>
                </div>
            </div>
        </Link>
    );
};

export default ProductCards;