//import { useState, useEffect } from 'react';
import {  useLoaderData, LoaderFunctionArgs,useParams} from 'react-router-dom';
//import {Link} from 'react-router-dom';
import { useContextProps } from '../context/ContextProps';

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

const ProductLoader = async ({ params }: LoaderFunctionArgs): Promise<productType> => {
  console.log(params,"this is the param")
  const res = await fetch(`/api/products/${params.id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  const data: productType = await res.json();
  return data;
};

const ProductInfo = () => {
    const {id} = useParams();
    const product =useLoaderData()as  productType;
    const {quantityIncreaseKarDo}=useContextProps();

    
    //const [productInfo, setProductInfo]=useState<productType>()
    //console.log(id,"Id is ",typeof id,"id type");
  return  (<>
  <div className=' w-full bg-indigo-300 h-[900px] relative flex items-center justify-center rounded-xl shadow-xl'>
  <div className='bg-emerald-300 h-[600px] w-[800px] flex flex-row justify-center gap-3 absolute  p-10 rounded-2xl shadow-2xl'>
    <div className='w-1/2'><img className='h-[500px] w-[300px] rounded-xl shadow-xl' src={product.image} alt="" /></div>
    <div className='w-1/2'>
        <h1><span className='text-xl font-medium mb-6'>{product.title}</span></h1>
        <p className='mt-6'>{product.description}</p>
        <h2 className='mt-4 text-lg font-medium'><span className='text-xl '>Category:{" "}</span>{product.category}</h2>
        <h4 className='mt-4 text-lg font-medium '><span className='text-xl '>Rating:{" "}</span>{product.rating.rate} out of 5</h4>
        <h3 className='mt-4 text-lg font-medium '><span className='text-xl '>Price:{" "}</span>${product.price}</h3>
        <h4 className='mt-4 text-lg font-medium '><span className='text-xl '> Purchased:{" "}</span>{product.rating.count}{" "}times</h4>
        <button onClick={()=>quantityIncreaseKarDo(Number(id))} className='px-5 py-2 mt-5 cursor-pointer hover:bg-fuchsia-300 bg-fuchsia-500 rounded-xl shadow-xl '> Add to Cart</button>
    </div>
  </div>
  </div>
  
      
  </>)
}


export {ProductInfo as default, ProductLoader};


