import { useContextProps } from "../context/ContextProps";






/*type CartItemProps={
    id:number 
    quantity:number 
}*/

const CartItem = ({id, quantity}:{id:number, quantity:number}) => {
    const {quantityIncreaseKarDo, removeKoroCartSe,products, quantityDecreaseKarDo/*getItemQuantity*/}=useContextProps();
    //const qunat =getItemQuantity(id);
    const item = products.find(i => i.id === id)
if (item == null) return null
return (

    <div className="grid grid-cols-[30%,70%] bg-lime-100 rounded-xl shadow-xl px-4 py-4">
        {/*imag start*/}
       <div><img src={item.image} alt="" className="h-[100px] w-[150px]"/></div>
       {/* img end*/}
       
       <div className="flex flex-col justify-between items-start gap-2">
            <div><span>{item.title}</span></div>

            {/*amount start*/}
            <div className="flex flex-row justify-between items-center gap-1 w-full ">
                <div className="flex flex-row ">
                    <span>{item.price}</span>
                    <div> 
                        x <span className="mx-2">{quantity}</span>
                    </div>

                </div>
                
                <div>{item.price*quantity}</div>
                    
    
            </div>
            {/*amount ends*/}
            {/*icon starts*/}
            <div className="flex flex-row justify-between items-center w-full">

                <div className="flex justify-between items-center gap-6">
                   <span onClick={()=>quantityIncreaseKarDo(id)} className="py-1 px-3 text-xl bg-lime-500 rounded-lg shadow-xl">+</span>
                   <span onClick={()=>quantityDecreaseKarDo(id)} className="py-1 px-3 text-xl bg-rose-500 rounded-lg shadow-xl">-</span>
                </div>
                <button onClick={()=>removeKoroCartSe(id)} className="ml-3 bg-indigo-500 text-white text-base px-3 py-1 rounded-lg shadow-xl">remove</button>

            </div>
            {/*icon ends*/}
            
            
            {/*<div className="flex flex-row justify-start items-start gap-3">
                <div className="flex flex-col justify-between items-center">
                  <span>{item.title}</span>
                  <div className="flex flex-row justify-start items-start gap-2">
                    
                     

                 </div>
                 
                 
                </div>
                

            </div>*/}
    
        </div>

    </div>


)
}

    export default CartItem