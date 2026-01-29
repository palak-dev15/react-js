import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      color:'royalblue',
      tag: 'Satisfied'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'lightseagreen',
      intro: '',
      tag: 'Underserved'
    },
    {
      img: 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'orange',
      intro: '',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'pink',
      intro: '',
      tag: 'Underwear'
    },
    {
      img:'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'Average'
    }
  ]

  const solutionsdata = [
  {
    id: "mobile",
    title: "Mobile Banking",
    description:
      "Manage your accounts on the go with our secure and easy-to-use mobile banking app.",
    icon: "mobile-download",
    color: "#3B82F6",
    buttonText: "Learn More",
  
  },
  {
    id: "payments",
    title: "Online Payments",
    description:
      "Pay bills, transfer funds, and make online purchases securely in just a few clicks.",
    icon: "bank-card",
    color: "#8B5CF6",
    buttonText: "Learn More",
    
  },
  {
    id: "loans",
    title: "Personal Loans",
    description:
      "Get quick access to personal loans with competitive interest rates and flexible terms.",
    icon: "hand-coin",
    color: "#14B8A6",
    buttonText: "Learn More",
  
  },
  {
    id: "investment",
    title: "Investment Services",
    description:
      "Grow your wealth with our smart investment tools and expert-backed strategies.",
    icon: "funds",
    color: "#F97316",
    buttonText: "Learn More",
  
  },
];

  return (
    <div>
      <Section1 users={users} />
      <Section2 solutionsdata={solutionsdata} />
    </div>
  )
}

export default App