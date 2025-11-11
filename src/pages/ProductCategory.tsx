import Product from "../components/Product";
import { useContextProps } from "../context/ContextProps"
//import { useState } from "react";


const ProductCategory = () => {

    

    const{products,type,SetTypefnc}=useContextProps();

    const CategoryNames =[...new Set(products.map(products=>products.category))]
    //const cat1= CategoryNames[1];

    /*function findProductItem(type:string){
        const productItem = products.filter(item=>item.category===type).map((product)=>(<Product key={product.id} {...product}/>))
        return productItem;

    }*/


    console.log(type, "this is the type of product")
    console.log(CategoryNames,"this is products")

  return (

  
    <div className="bg-[#F5F5DC]">
        <form>
                <h2 className="text-3xl text-center font-semibold mb-6 mt-4">Categorys of Product</h2>

                <div className="mb-4">
                  <label htmlFor="type" className="block text-gray-700 font-bold mb-2">
                    Category</label>
                  <select
                    id="type"
                    name="type"
                    className="border rounded w-full py-2 px-3"
                    value={type}
                    onChange={(e) => SetTypefnc(e.target.value)}
                    required>
                    <option value="Not Selected">Select Category</option>
                        {CategoryNames.map((name)=>(<option key={name} value={name}>{name}</option>))}
                    {/*<option value="Full-Time">"Full-Time"</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Remote">Remote</option>
                    <option value="Internship">Internship</option>*/}
                  </select>
                </div>
        </form>

      <div className="w-[60%] bg-[#F5F5DC] mx-auto py-8  grid  md:grid-cols-2 gap-6 sm:grid-cols-1 ">
          {products.filter(item=>item.category===type).map((product)=>(<Product key={product.id} {...product}/>))}
          {/*type && findProductItem(type)*/}
      </div>

    </div>
    

  )
}

export default ProductCategory