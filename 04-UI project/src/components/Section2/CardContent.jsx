import React from 'react'
import Card from './Card'
import CardButton from './CardButton'

const CardContent = (props) => {
  return (
  <div className='bg-white-90 h-53 w-100 z-10 p-6 rounded-2xl
  backdrop-blur
  shadow-[0_8px_24px_rgba(0,0,0,0.10)]
  hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]
  transition-all
  duration-300'>
           <Card color={props.color} icon={props.icon} title={props.title} description={props.description}/>
           <CardButton color={props.color} buttonText={props.buttonText}/>
        </div>
  )
}

export default CardContent