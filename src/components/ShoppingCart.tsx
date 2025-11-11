import { useContextProps } from "../context/ContextProps";

//import StoreItems from '../data/items.json'
import CartItem from "./CartItem";





const ShoppingCart = ({ isOpen }: { isOpen: boolean }) => {
  const { toggleCart, cartItems, products } = useContextProps();

  if (!isOpen) return null; // <-- add this line

  return (
    <div className="fixed inset-0 z-50 flex h-screen">
      <div
        className="fixed inset-0 duration-300"
        onClick={toggleCart}
      ></div>

      <div className="ml-auto w-full max-w-[648px] overflow-y-scroll bg-slate-200 p-6 shadow-lg transform duration-300 translate-x-0">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-bold">Cart</h2>

          <button
            onClick={toggleCart}
            className="text-2xl text-white-500 hover:text-white-700 rounded-md px-5 py-3"
          >
            close
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {cartItems.map(item => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>

        <span className="mt-6 block text-right text-lg font-semibold">
          Total: $
          {cartItems
            .reduce((total, item) => {
              const product = products.find(p => p.id === item.id);
              return total + (product?.price || 0) * item.quantity;
            }, 0)
            .toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default ShoppingCart