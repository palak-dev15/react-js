
import {useState} from 'react'

const App = () => {
  // const [num, setNum] = useState([0,1,2,3,4,5])
  // const btnClick = () => {
  // setNum(prev => [...prev, prev.length])
  // }

//   const [user, setUser] = useState({name:"palak", age:20})

// const btnClick = ( ) => {
//   setUser(prev => ({...prev, age:21}))

const [isOpen, setIsOpen] = useState(false)

const btnClick = () => {  setIsOpen(prev => !prev)

}
  return (
    <div>
      {/* <h1>{user.name} is {user.age} years old</h1>
      <button onClick={btnClick}>Click me</button> */}

      <button onClick={btnClick}>{isOpen ? "Close" : "Open"}</button>
     {isOpen && <h1>Content is open</h1>}

    </div>
  )
}

export default App