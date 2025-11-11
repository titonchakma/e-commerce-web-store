import { createContext,ReactNode, useState,useContext ,useEffect} from "react";
import ShoppingCart from "../components/ShoppingCart";
import { useLocalStorage } from "../hooks/useLocalStorage";


interface ContextProviderProps {
    children: ReactNode;
  }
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

  interface CartItem{
    id:number 
    quantity: number
}

  

  interface ContextProps{
    products:productType[]
    type:string
    SetTypefnc: (selectedType: string) => void;
    toggleCart:()=>void
    getItemQuantity:(id:number)=>number 
    quantityIncreaseKarDo:(id: number) => CartItem[]
    quantityDecreaseKarDo:(id:number)=> CartItem[]
    removeKoroCartSe:(id:number)=>void
    cartItems: CartItem[]
   
  }

  const ContextProps =createContext({} as ContextProps);

  export function useContextProps() {
    return useContext(ContextProps);
  }


  
  export const ContextProvider = ({children}:ContextProviderProps) => {

    const [products, setProducts]=useState<productType[]>([]);
    const [cartItems, setCartItems] = useLocalStorage<CartItem[]>("shopping-cart",[])
    const [isOpen,setOpen]=useState<boolean>(false)

    const[type, setType] =useState<string>("");

    const SetTypefnc = (selectedType: string) => {
      setType(selectedType);
    };

    const toggleCart=()=>{
      setOpen(prev=>!prev);
     }

    /* useEffect(() => {
      localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    useEffect(() => { 
      const storedProducts = localStorage.getItem('products');
      if (storedProducts) {
        const products = JSON.parse(storedProducts);
        setProducts(products);
      }
    }, []);
    */

    function getItemQuantity(id:number):number{
      const item = cartItems.find(item => item.id === id);
      return item ? item.quantity : 0;
      }


      
      function quantityIncreaseKarDo(id: number): CartItem[]{
        // console.log("quantityIncreaseKarDo:", id);
        const updatedCart = [...cartItems];

        for (let i = 0; i < updatedCart.length; i++) {
          if (updatedCart[i].id === id) {
            updatedCart[i].quantity += 1;
            setCartItems(updatedCart);
            return updatedCart;
          }
        }
      
        
      if(updatedCart.find(item => item.id === id)==null){
      
        updatedCart.push({ id, quantity: 1 });
        setCartItems(updatedCart);
        return updatedCart;
      }
      
        
        return updatedCart;
     }


     function quantityDecreaseKarDo(id:number):CartItem[]{
      // console.log("quantityDecreaseKarDo :", id);
       /*setCartItems(currItems => {
           if (currItems.find(item => item.id === id)?.quantity === 1) {
             return currItems.filter(item => item.id !== id)
           } else {
             return currItems.map(item => {
               if (item.id === id) {
                 return { ...item, quantity: item.quantity - 1 }
               } else {
                 return item
               }
             })
           }
         })*/

        const updatedCart = [...cartItems];

        for (let i = 0; i < updatedCart.length; i++) {
          if (updatedCart[i].id === id) {
            if (updatedCart[i].quantity > 1) {
              updatedCart[i].quantity -= 1;
              setCartItems(updatedCart);
             
            } else {
              const newCart = updatedCart.filter(item => item.id !== id);
              setCartItems(newCart);
              
            }
          }
        }

        return updatedCart;
        console.log("updatedCart",updatedCart)

   }

   function removeKoroCartSe(id:number){
    //console.log(" removeKoroCartSe :", id);
    setCartItems(currItems => {
        return currItems.filter(item => item.id !== id)
      })

}
   


    // useEffect starts
      useEffect(()=>{
        const fetchJobs =async()=>{
    
          const apiUrl =  '/api/products';
    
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
          
    
        }
        fetchJobs();
    
      }, [products,setProducts]);

    //useEffect finish
      
    return (
      <ContextProps.Provider value={{products,
      type,
      SetTypefnc,
      cartItems,
      removeKoroCartSe,
      quantityDecreaseKarDo,
      quantityIncreaseKarDo,
      getItemQuantity,
      toggleCart }}>
        {children}
        <ShoppingCart isOpen={isOpen}/>
      </ContextProps.Provider>
    )
  }
  
  