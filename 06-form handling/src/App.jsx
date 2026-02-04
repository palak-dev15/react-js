import { useState } from 'react'
import './App.css'

// const App = () => {
  
//   const [title, setTitle] = useState('')

// const handleSubmit = (e) => {
//   e.preventDefault()
//   console.log(title)
// }
//   return (
//     <div>
//       <form onSubmit= { (e) => { handleSubmit(e)}}>
//         <input 
//         type="text" 
//         value={title} 
//         placeholder='Enter title'
//         onChange={(e) => setTitle(e.target.value)} 
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   )
// }


const App = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev,[name]: value}));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!form.username || !form.email || !form.password) {
      alert("All fields are required!");
      return;
    }

    console.log("Form submitted:", form);

    setForm({
      username: "",
      email: "",
      password: ""
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "300px" }}>
      <h2>Signup Form</h2>

      <form onSubmit={submitHandler}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <label>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(prev => !prev)}
          />
          Show Password
        </label>

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {/* Live preview */}
      <h4>Live Preview 👇</h4>
      <p>Username: {form.username}</p>
      <p>Email: {form.email}</p>
      <p>Password: {form.password}</p>
    </div>
  );
};

export default App;
