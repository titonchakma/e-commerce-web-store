
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-[100px] min-h-screen"><Outlet /></div>
        
        <Footer />
    </>
  )
}

export default Layout