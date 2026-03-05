import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full p-6 w-2/3 flex gap-10 overflow-x-auto flex-nowrap rounded-4xl'>
        {props.users.map(function(element, idx){
            return <RightCard key={idx} id={idx} img={element.img} tag={element.tag} />
        })}
    </div>
  )
}

export default RightContent