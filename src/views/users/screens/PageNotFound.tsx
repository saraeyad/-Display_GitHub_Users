
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export const PageNotFound = () => {
  return (
 
    <div className="space-y-4 bg-black/30 flex flex-col items-center justify-center  rounded-2xl p-8 border border-white/8 shadow-lg backdrop-blur-xl  h-full">
      <h1 className="text-2xl font-semibold"> 404 - Page not found</h1>
      <p className="text-slate-400">Sorry, we couldn&apos;t find the page you were looking for.</p>
      <Button asChild variant="outline" className="border-white/20">
        <Link to="/">Go back to the home page</Link>
      </Button>
    </div>
  )
}