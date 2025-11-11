//import { useContextProps } from "../context/ContextProps"
import { useParams, useLoaderData } from "react-router";
import Product from "../components/Product";

interface productType{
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

const CategoryLoader = async (): Promise<productType[]> => {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error("Failed to fetch product");
  const data: productType[] = await res.json();
  return data;
};

const FilterCategory = () => {
    
    const {category}=useParams();
    const products =useLoaderData()as  productType[];
    const products1 =products.filter((product)=>product.category===category);
  return (
    <div className="px-6 py-4 mx-auto w-[65%] ">
      <h2 className="text-2xl font-bold text-center mb-6">
        Category: {category}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products1.map(product => (
          <Product key={product.id} {...product} />
        ))}
      </div>
    </div>
  )
}

export { FilterCategory as default,CategoryLoader}