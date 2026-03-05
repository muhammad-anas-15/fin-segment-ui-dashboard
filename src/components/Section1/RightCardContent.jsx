import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='h-full w-full top-0 left-0 absolute p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full text-2xl font-bold h-14 w-14 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-xl leading-relaxed mb-10 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium incidunt perferendis temporibus expedita, consectetur esse molestias ex omnis magnam consequatur?</p>

                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full text-lg'><i class="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent

