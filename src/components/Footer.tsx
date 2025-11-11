import { useContextProps } from "../context/ContextProps";

const Footer = () => {
  const{products}=useContextProps();
  
    const CategoryNames =[...new Set(products.map(products=>products.category))]
    //console.log(CategoryNames, "The category arrays is")
  return (
    <div className="bg-[#008ECC] py-11 w-full grid grid-cols-[40%,60%] text-white">
      <div className="flex justify-center items-center"><h1 className="text-4xl font-semibold">EBay</h1></div>
      <div className="flex flex-row gap-[50px]">

        <div>
          <h2 className="border-b-[3px] pb-2 text-xl font-medium mb-6">Most Popular Categories</h2>
          <div>{CategoryNames.map((category)=><li key={category} className="text-lg font-normal"><a href={`/category/${category}`}>{category}</a></li>)}</div>
        </div>

        <div className="text-lg font-normal">
          <h2 className="border-b-[3px] pb-2 text-xl font-medium mb-6">Customer Services</h2>
        
          <li>About Us</li>
          <li>Terms And Conditions</li>
          <li>FAQ</li>
          <li>Privacy Policy</li>
          <li>E-waste Policy</li>          
          <li>Cancellation Policy & Return Policy</li>
          
        </div>
      </div>
    </div>
  
  )
}

export default Footer