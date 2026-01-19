import React from 'react'
import Card from './components/card.jsx'

const users = [
  {
    user: "Palak Patware",
    age: 20,
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400",
    intro: "Creative developer who loves clean UI and learning modern technologies."
  },
  {
    user: "Vikas Sen",
    age: 18,
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    intro: "Energetic student passionate about problem solving and frontend development."
  },
  {
    user: "Lakshya Malvi",
    age: 22,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    intro: "Calm thinker who enjoys backend logic and scalable system design."
  },
  {
    user: "Pranav Mahajan",
    age: 24,
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400",
    intro: "Focused professional interested in startups, leadership, and product building."
  },
  {
    user: "Aarav Mehta",
    age: 21,
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    intro: "Curious learner exploring full stack development and cloud platforms."
  },
  {
    user: "Ananya Sharma",
    age: 19,
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400",
    intro: "Design-oriented coder with strong interest in animations and UX."
  },
  {
    user: "Rohan Verma",
    age: 23,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    intro: "Analytical mind who enjoys debugging complex JavaScript applications."
  },
  {
    user: "Sneha Kulkarni",
    age: 22,
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    intro: "Detail-focused developer passionate about accessibility and inclusive design."
  },
  {
    user: "Aditya Rao",
    age: 25,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    intro: "Experienced engineer with strong fundamentals in data structures."
  },
  {
    user: "Neha Joshi",
    age: 21,
    img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400",
    intro: "Motivated learner balancing academics with personal coding projects."
  },
  {
    user: "Kunal Bansal",
    age: 26,
    img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400",
    intro: "Tech enthusiast interested in performance optimization and clean architecture."
  },
  {
    user: "Pooja Nair",
    age: 24,
    img: "https://images.unsplash.com/photo-1548142813-c348350df52b?w=400",
    intro: "Creative problem solver blending logic with aesthetic user experiences."
  },
  {
    user: "Rahul Khanna",
    age: 27,
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
    intro: "Seasoned developer mentoring juniors and building scalable applications."
  },
  {
    user: "Ishita Kapoor",
    age: 22,
    img: "https://images.unsplash.com/photo-1545996124-0501ebae84d0?w=400",
    intro: "Quick learner focused on mastering React and modern JavaScript."
  },
  {
    user: "Siddharth Jain",
    age: 28,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    intro: "Product-driven engineer who enjoys solving real-world problems."
  },
  {
    user: "Kavya Singh",
    age: 20,
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400",
    intro: "Aspiring developer enthusiastic about learning and experimenting daily."
  }
];

const App = () => {
  return (
   <div className='parent' >
      {users.map((person , idx) => (
        <div key={idx}> <Card user={person.user} age={person.age} img={person.img} intro={person.intro} /></div>
      ))}
   </div>
  )
}

export default App