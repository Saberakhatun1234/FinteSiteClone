


import { ModeToggle } from "./mode-toggle"
function Navbar() {

// const [mode, setMode]= useState(false)


// const handleMode=()=>{
//     setMode(!mode)
// }


    const navItems=[{
        href:"/",
        title:"Founder",
    },
    {
        href:"/guide",
        title:"Guide",
    },
    {
        href:"/pricing",
        title:"Pricing",
    },
    {
        href:"/login",
        title:"Log In",
    }

]

  return (
    
    <div className="max-w-5xl mx-auto relative ">
             <div className="absolute bg-gray-200 w-[2px] min-h-screen left-0 inset-y-0"></div>
      <div className="absolute bg-gray-200 w-[2px] min-h-screen inset-y-0  right-0"></div>
      
    <nav className="flex justify-between px-8 py-3 z-[9999] ">
        <div>
            <img src="./src/assets/logo (1).svg"alt="logo" className="brightness-100"/>
        </div>
      <div className="flex gap-5 text-center">
{
    navItems.map((item ,index)=>(
        <a href={item.href} key={index} className="text-sm font-medium ">{item.title}</a>
    ))


}
<button className="bg-blue-600 text-white text-sm font-medium px-4 py-1  rounded-lg text-shadow ">Start free trial</button>
<ModeToggle/>

      </div>
    </nav>
    </div>
  
  )
  
}

export default Navbar
