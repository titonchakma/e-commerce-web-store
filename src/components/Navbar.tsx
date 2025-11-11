
import {Link, NavLink} from 'react-router-dom'
import { useContextProps } from '../context/ContextProps'

const Navbar = () => {

  const {toggleCart}=useContextProps()
  return (
    <>
    <section className='relative'>
    <nav className="h-[100px] w-full bg-[#004f44]  fixed z-50">
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                {/*Logo*/}
                {/*flex-shrink-0*/}
                <div>
                    <Link className="flex justify-between items-center mr-4" to="/">
                    <span className="hidden md:block text-white text-2xl font-bold ml-2">
                        Ebay
                    </span>
                    </Link>
                </div>
                
                    {/*space-x-2*/}
                <div className="flex justify-between items-center gap-12">
                    <NavLink
                    to="/"
                    className={({isActive}:{isActive:boolean})=> isActive? 'text-white bg-cyan-500 hover:bg-cyan-100 hover:text-blue-950 rounded-md px-3 py-2': 'text-white hover:bg-cyan-500 hover:text-white rounded-md px-3 py-2'}
                    >Home</NavLink>
                    <NavLink
                    to="/products"
                    className={({isActive}:{isActive:boolean})=> isActive ? 'text-white bg-cyan-500 hover:bg-cyan-100 hover:text-blue-950 rounded-md px-3 py-2': 'text-white hover:bg-cyan-500 hover:text-white rounded-md px-3 py-2'}
                    >Product List</NavLink>
                    <NavLink
                    to="/category"
                    className={({isActive}:{isActive:boolean})=> isActive? 'text-white bg-cyan-500 hover:bg-cyan-100 hover:text-blue-950 rounded-md px-3 py-2': 'text-white hover:bg-cyan-500 hover:text-white rounded-md px-3 py-2'}
                    >Product Category</NavLink>
                </div>
                <div>
                 <button onClick={toggleCart} className="w-14 h-14 z-10 mr-6 mt-2 bg-green relative rounded-full border border-blue-500 text-blue-400 hover:bg-blue-400 hover:text-white">
                   <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                    fill="currentColor"
                    className='w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                   <path d="M96 0C107.5 0 117.4 8.19 119.6 19.51L121.1 32H541.8C562.1 32 578.3 52.25 572.6 72.66L518.6 264.7C514.7 278.5 502.1 288 487.8 288H170.7L179.9 336H488C501.3 336 512 346.7 512 360C512 373.3 501.3 384 488 384H159.1C148.5 384 138.6 375.8 136.4 364.5L76.14 48H24C10.75 48 0 37.25 0 24C0 10.75 10.75 0 24 0H96zM128 464C128 437.5 149.5 416 176 416C202.5 416 224 437.5 224 464C224 490.5 202.5 512 176 512C149.5 512 128 490.5 128 464zM512 464C512 490.5 490.5 512 464 512C437.5 512 416 490.5 416 464C416 437.5 437.5 416 464 416C490.5 416 512 437.5 512 464z" />
                   </svg>

                   {/*<span className="absolute w-7 h-7 bg-red-400 text-gray-100 rounded-full  border-blue-500 bottom-0 right-0 translate-x-1/4 translate-y-1/4 "></span>*/}
                  </button > 
                </div>
            </div> 
        </nav>
    </section>
        
    </>
  )
}

export default Navbar