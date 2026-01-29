import React from 'react'

const CardContent = (props) => {
  return (
  <div className='bg-white-90 h-53 w-100 z-10 p-6 rounded-2xl
  backdrop-blur
  shadow-[0_8px_24px_rgba(0,0,0,0.10)]
  hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]
  transition-all
  duration-300'>
            <div className='flex justify-between'>
                <div className='h-15 w-15 shrink-0 rounded-full flex items-center justify-center' style={{backgroundColor:props.color}}>
                    <i className={`ri-${props.icon}-line text-white text-3xl`}></i>
                </div> 
                <div>
                    <h1 className='text-black text-xl font-semibold px-5'>{props.title}</h1> 
                    <p className='text-gray-800 text-m px-4 mt-2'>{props.description}</p> 
                </div>
            </div>
            <div className='ml-49 mt-5'>
                <button className='text-white text-center px-5 py-1.5 rounded-full ml-8' style={{backgroundColor:props.color}}>{props.buttonText}</button>
            </div>
            
        </div>
  )
}

export default CardContent