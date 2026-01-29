import React from 'react'
import HeadingText from './HeadingText'
import PageContent from './PageContent'

const Section2 = (props) => {
  return (
    <div className='h-screen w-full  bg-white py-25 pr-20 pl-15'>
      <HeadingText />
      <PageContent solutionsdata={props.solutionsdata} />
    </div>
  )
}

export default Section2