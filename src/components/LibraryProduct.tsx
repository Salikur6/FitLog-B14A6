import React from 'react';
import { LlibraryData } from './api';
import ProductCards from './ProductCards';
import { libraryDataTypes } from './apiTypes';

const LibraryProduct = async() => {

    const productData: libraryDataTypes[] = await LlibraryData()
    console.log(productData)
    return (
        <div className='my-10 container mx-auto p-3' id='workout'>
            <div>
                <h2 className='text-4xl font-bold mb-3'>The Library</h2>
            <p className='text-[#9CA3AF]'>
               Twelve lifts covering every major muscle group. 
            </p>
            </div>


            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6'>


                {

                    productData.map((data: libraryDataTypes) =><ProductCards data={data} key={data.id}></ProductCards>)
                }
            </div>
        </div>
    );
};

export default LibraryProduct;