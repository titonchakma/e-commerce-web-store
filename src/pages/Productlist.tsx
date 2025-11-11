import { useContextProps } from "../context/ContextProps";
import Product/*, { productItemProps } */from "../components/Product";

//import Product/*, { productItemProps } */from "../components/Product";


/*interface productType{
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

}*/



const Productlist = ({isHome=false}:{isHome:boolean}) => {

  const {products}=useContextProps();

  const slicedItem= isHome? products.slice(0,3): products;
  
  
  

  /*const [products, setProducts]=useState<productType[]>([]);
  useEffect(()=>{
    const fetchJobs =async()=>{

      const apiUrl = 'https://fakestoreapi.com/products';

      try{
        const res =await fetch(apiUrl);
        const data =await res.json();
        setProducts(data);
        console.log(data);

      }catch(error){
        console.log("There may be some erro",error)
      }/*finally{
        setLoading(false);
      }*/
      

   /* }
    fetchJobs();

  }, []);}*/
  return (
    <>
    {/*{products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <img src={product.image} alt={product.title} width={100} />
          <p>${product.price}</p>
          <p>{product.description}</p>
          <p>Rating: {product.rating.rate} ({product.rating.count})</p>
        </div>
    ))}*/}
     <div className="bg-[#F5F5DC] ">
        <div className=" pt-10 pb-10 mx-auto w-[80%] grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-7 ">
            {slicedItem?.map((product)=>(<Product key={product.id} {...product}/>))}
        </div>
    </div>
    </>
  )
}

export default Productlist