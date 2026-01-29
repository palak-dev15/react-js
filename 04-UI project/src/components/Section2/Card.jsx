import React from 'react'

const Card = (props) => {
  return (
     <div className='flex justify-between'>
                <div className='h-15 w-15 shrink-0 rounded-full flex items-center justify-center' style={{backgroundColor:props.color}}>
                    <i className={`ri-${props.icon}-line text-white text-3xl`}></i>
                </div> 
                <div>
                    <h1 className='text-black text-xl font-semibold px-5'>{props.title}</h1> 
                    <p className='text-gray-800 text-m px-4 mt-2'>{props.description}</p> 
                </div>
     </div>
  )
}

export default Card