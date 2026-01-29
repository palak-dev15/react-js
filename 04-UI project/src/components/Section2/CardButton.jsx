import React from 'react'

const CardButton = (props) => {
  return (
    <div className='ml-40 mt-5 mr-6'>
        <button className='text-white text-center w-full px-5 py-1.5 rounded-full ml-8' style={{backgroundColor:props.color}}>{props.buttonText} <i className="ri-arrow-right-line text-white text-xl"></i></button>
    </div>
  )
}

export default CardButton