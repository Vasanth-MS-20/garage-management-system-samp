import Footer from "@/components/navigations/Footer"
import Navbar from "@/components/navigations/Header"
import { Outlet } from "react-router-dom"

const MainLayout = () => {
  return (
    <>
        <Navbar />
        <main>
            <Outlet />
        </main>
        <Footer />
    </>
  )
}

export default MainLayout