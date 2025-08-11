import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Fintaimg from "./components/Fintaimg"
import { ThemeProvider } from "@/components/theme-provider"


function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      
   
    <div>
      <div className=" relative">
      
     <Navbar/>
     <Hero/>
     <Fintaimg/>
    </div>
    </div>
     </ThemeProvider>
  )
}

export default App
