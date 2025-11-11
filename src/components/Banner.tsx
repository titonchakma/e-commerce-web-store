
const Banner = () => {
  return (
    <>
    <section>
      <div className="flex flex-row gap-2 w-full h-[500px]  bg-[#004f44] justify-between ">
        
        <div className="w-1/2  flex items-center justify-center">
          
          <div className=" text-white py-10 px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Our Store</h1>
              <p className="text-lg md:text-xl mb-6">
                Discover the best products at unbeatable prices.
              </p>
              <a
                href="/products"
                className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Browse Products
              </a>
            </div>
          </div>

        </div>

       
        <div className="w-1/2 h-full flex items-center justify-center ">
          <div className="  grid grid-cols-[150px_150px_150px] grid-rows-[150px_150px] gap-2">
            
            <div className="  flex items-center justify-center bg-white rounded-md shadow-md ">
              <img
                className="w-[150px] h-[150px] object-contain"
                src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
                alt=""
              />
            </div>

            
            <div className=" col-span-2 row-span-2 flex items-center justify-center bg-white rounded-md shadow-md ">
              <img
                className="h-full w-full object-contain overflow-hidden"
                src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
                alt=""
              />
            </div>
            
            <div className=" flex items-center justify-center bg-white rounded-md shadow-md">
              <img
                className="w-[150px] h-[150px] object-cover"
                src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Banner