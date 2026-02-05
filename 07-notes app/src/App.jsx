import React, { useState } from 'react'
import Header from './components/header'
import Footer from './components/footer'


const App = () => {
  const [data, setData] = useState({ title: '', description: '' })
  const [task, setTask] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const submitHandler = (e) => {
    e.preventDefault()

    if (!data.title && !data.description) return

    setTask((prev) => [...prev, data])
    setData({ title: '', description: '' })
  }

  // ✅ MOVE deleteNote OUTSIDE
  
  const deleteNote = (idx) => {
    setTask((prev) => prev.filter((_, index) => index !== idx))
  }

  return (
    <div className = " bg-gray-200 min-h-lvh max-h-auto ">
      <Header/>

      <main className="flex items-center justify-center">
        <form
          onSubmit={submitHandler}
          className="bg-white h-45 w-120 mt-12 relative rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.5)] p-5"
        >
          <input
            type="text"
            placeholder="Title"
            name="title"
            value={data.title}
            onChange={handleChange}
            className="text-xl outline-none w-full"
          />

          <textarea
            placeholder="Take a note..."
            name="description"
            value={data.description}
            onChange={handleChange}
            className="text-md mt-3 outline-none w-full resize-none"
          />

          <button
            type="submit"
            className="bg-amber-400 absolute -bottom-6 right-6 rounded-full text-white h-13 w-13 font-semibold hover:bg-yellow-500 active:scale-95"
          >
            Add
          </button>
        </form>
      </main>

      {/* NOTES LIST */}
      <div className=" mt-10 p-10">
        <h1 className="text-2xl font-semibold text-gray-700">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 mt-6 h-[90%] overflow-auto">
          {task.map((elem, idx) => (
            <div
              key={idx}
              className="flex justify-between flex-col relative h-52 w-40 rounded-xl pt-9 pb-4 px-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
            >
              <div>
                <h3 className="leading-tight text-lg wrap-break-word font-bold">
                  {elem.title}
                </h3>

             
                <p className="mt-2 leading-tight text-xs wrap-break-word font-semibold text-gray-600">
                  {elem.description}
                </p>
              </div>

              <button
                onClick={() => deleteNote(idx)}
                className="w-full active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">
              
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App


// const App = () => {

//   const [data, setData] = useState({email:'', password:''})
//   const [task, setTask] = useState([])

//   const submitHandler = (e) => {
//     e.preventDefault();
//     if (!data.email || !data.password) return
//     setTask((prev)=> [...prev,data])
//     setData({email:'', password:''})
//   }
//    const changeHandler = (e)=> {
//   const {name,value} = e.target
//   setData(prev => ({
//   ...prev,
//   [name]: value
//   }))

//   }


//   return (
//     <div>
//       <form onSubmit={(e)=>{submitHandler(e)}}>
//         <input type="text"
//         placeholder='Name'
//         name = "email"
//         value = {data.email}
//         onChange = {changeHandler} />
      
//        <input type="password"
//         placeholder='password'
//         onChange = {changeHandler}
//         name = "password"
//         value = {data.password}
//          />

//         <button type='submit'>Submit</button>

//        {task.map((elem, index) => (
//         <div key={index}>
//           <p>Email: {elem.email}</p>
//           <p>Password: {elem.password}</p>
//         </div>
//       ))}
//       </form>
//     </div>
//   )
// }

// export default App
