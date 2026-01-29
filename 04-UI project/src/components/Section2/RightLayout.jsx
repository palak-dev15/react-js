import React from 'react'
import CardContent from './CardContent'
import 'remixicon/fonts/remixicon.css'
const RightLayout = (props) => {
  return (
    <div className='w-2/3 grid grid-cols-1 px-10 md:grid-cols-2 gap-x-12 gap-y-8'>
    {props.solutionsdata.map(function(elem,idx){

          return <CardContent key={idx} color={elem.color} title={elem.title} description={elem.description} icon={elem.icon} buttonText={elem.buttonText} />
        })}
        
    </div>
   
  )
}

export default RightLayout