import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
        <div className='p-6'>
            <h3 className='mb-7 text-6xl font-bold'>Prospective <br/>customer <br/>segmentation</h3>
            <p className='text-xl font-medium text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae tempore cupiditate omnis totam nam corrupti deleniti, sequi atque alias ipsa!</p>
        </div>
        <div className='text-6xl'>
            <i className="ri-arrow-right-up-line"></i>
        </div>
    </div>
  )
}

export default LeftContent