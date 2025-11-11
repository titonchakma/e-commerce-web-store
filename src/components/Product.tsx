import { Link } from "react-router"
import { useContextProps } from "../context/ContextProps"

 export interface productItemProps {
    id:number 
    title: string 
    price:number 
    description:string 
    category:string 
    image:string 
    rating:ratingType

}
interface ratingType{
    rate:number 
    count:number
  
  }

const Product = ({id,title,price,image}:productItemProps) => {
  const {quantityIncreaseKarDo}=useContextProps();
  return (
    
  
    <div className="w-[300px] h-[400px] sm:m-auto bg-violet-200 p-4 rounded-xl shadow-xl relative">
        <div className="  bg-white p-3 my-auto mx-auto w-auto h-full rounded-xl">
            <div className="mt-3 mb-3 h-4/5">
                <div className="">
                  <img src={image} className="w-[170px] h-[170px]" alt="" />
                  <h1>{title}</h1>
                </div>
                
            </div>
            <div className="flex flex-row justify-evenly items-center  gap-2">
              <span className="text-rose-500 text-lg font-medium px-3 py-1 bg-gray-200 rounded-xl shadow-xl">${price}</span>
              <button onClick={()=>quantityIncreaseKarDo(id)} className="w-8 h-8   bg-green relative rounded-xl border border-blue-500 text-blue-400 hover:bg-blue-400 hover:text-white">
                  <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 576 512"
                  fill="currentColor"
                  className='w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
                  >
                  <path d="M96 0C107.5 0 117.4 8.19 119.6 19.51L121.1 32H541.8C562.1 32 578.3 52.25 572.6 72.66L518.6 264.7C514.7 278.5 502.1 288 487.8 288H170.7L179.9 336H488C501.3 336 512 346.7 512 360C512 373.3 501.3 384 488 384H159.1C148.5 384 138.6 375.8 136.4 364.5L76.14 48H24C10.75 48 0 37.25 0 24C0 10.75 10.75 0 24 0H96zM128 464C128 437.5 149.5 416 176 416C202.5 416 224 437.5 224 464C224 490.5 202.5 512 176 512C149.5 512 128 490.5 128 464zM512 464C512 490.5 490.5 512 464 512C437.5 512 416 490.5 416 464C416 437.5 437.5 416 464 416C490.5 416 512 437.5 512 464z" />
                  </svg>

                  {/*<span className="absolute w-7 h-7 bg-red-400 text-gray-100 rounded-lg  border-blue-500 bottom-0 right-0 translate-x-1/4 translate-y-1/4 "></span>*/}
              </button> 
              
              {/*<button className="px-3 py-1 bg-cyan-300 rounded-lg shadow-lg text-emerald-600 text-base font-normal hover:bg-cyan-500 hover:text-white cursor-pointer">Buy Now</button>*/}
              <Link to={`/products/${id}`} className="px-3 py-1 bg-cyan-300 rounded-lg shadow-lg text-emerald-600 text-base font-normal hover:bg-cyan-500 hover:text-white cursor-pointer ">Details</Link>

            </div>
      

        </div>
    </div>
    
    


  )
}

export default Product