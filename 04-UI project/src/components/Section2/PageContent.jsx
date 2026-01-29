import React from 'react'
import LeftIllustration from './LeftIllustration'
import RightLayout from './RightLayout'

const PageContent = (props) => {
  return (
<div className='flex items-center ml-5 h-[80vh]'>
   <LeftIllustration />
   <RightLayout solutionsdata={props.solutionsdata} />
   
</div>
   
  )
}

export default PageContent
