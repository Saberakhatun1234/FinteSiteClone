import { ArrowRight } from "lucide-react"
import { Button } from "./ui/button"

function Hero() {
  return (
      
    <div className="max-w-5xl mx-auto pt-24 relative ">
       
   
      <div className="bg-radial-[at-50%_25%] from-white to-blue-300 to-75% w-full h-[200px] absolute top-5 ">
        
      </div>
      <div className=" flex flex-col items-center justify-center  ">
        <a href="/"  className="flex items-center gap-2 px-1 py-0.5 border rounded-lg bg-[#e4e4e4] backdrop-blur-lg border-neutral-200 text-neutral-600 text-sm hover:bg-[#edecec] transition-colors" >QSBS just go better in july 2025  <ArrowRight className="size-4"/></a>
        <h1 className="text-5xl font-bold text-center mt-4 max-w-xl">Magically simplify accounting and taxes</h1>
        <p className="text-lg text-neutral-500 max-w-lg my-4 text-center">Automated bookkeeping, effortless tax filing, real time insights. Set up in 10 mins. Back to building by 1:36pm.</p>
        <div >
            <Button className="bg-blue-600 hover:bg-blue-700 mx-4"> Start free trial</Button>
            <Button variant="ghost" className="hover:bg-slate-300">Pricing <ArrowRight className="size-2"/></Button>
        </div>
        <p className="font-extralight text-gray-400 mt-5">Currently for US-based Delaware C-Corps.</p>
       
      </div>
    </div>
    
  )
}

export default Hero
