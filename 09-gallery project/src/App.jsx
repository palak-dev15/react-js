import React, { useEffect, useState } from 'react'
import axios from 'axios'
// import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  useEffect(function () {
    const getData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
      setUserData(response.data)
    }
    getData()
  }, [index])

  let printUserData = <h1 className=''>Loading...</h1>

  if (userData.length>0){
    printUserData = userData.map(function(elem,idx){
     
     return <div key={idx}>
       <a href={elem.url} target="_blank" rel="noopener noreferrer">
        <div className='h-50 w-60 bg-white'>
        <img className= 'h-full w-full object-cover' key={idx} src={elem.download_url} alt="" />
        </div>
        <h2 className='text-lg font-semibold'>{elem.author}</h2> </a> 
      </div>
    })
  }
   


  return (
    <div className='bg-black p-5 h-screen overflow-auto text-white '>
      <div className='flex flex-wrap gap-4'>
      {printUserData}
      </div>
      <div className='flex justify-center gap-6 items-center p-4 '>
        <button
      className='bg-yellow-500 px-3 py-2 text-white cursor-pointer  hover:bg-yellow-600 active:scale-95 text-sm rounded-xl'
      onClick={()=> {
       setIndex ( index-1)
      }}>
         Prev 
      </button>
      <h4>Page {index}</h4>
      <button
      className='bg-yellow-500 px-3 py-2 text-white cursor-pointer hover:bg-yellow-600 active:scale-95 text-sm rounded-xl'
      onClick={()=> {
       setIndex ( index+1)
      }}>
         Next
      </button>
      </div>
    </div>

  )
}

export default App