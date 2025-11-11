import { useState, useEffect } from "react";



export function useLocalStorage <T> (key:string,initialValue:T| (()=>T)) {

    const [storedValue, setStoredValue] = useState<T>(() => {
       const jsonValue = localStorage.getItem(key);
       if (jsonValue !== null) {
         return JSON.parse(jsonValue);
       }
         if (typeof initialValue === "function") {
            return (initialValue as () => T)();
         } else {
            return initialValue;
         }
         return initialValue;
    }
    );

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(storedValue));
        console.log("storedValue:",storedValue);
        console.log("key:",key);
        console.log("localStorage:",localStorage.getItem(key));
    }, [key, storedValue]);
      
  return  [storedValue, setStoredValue] as [typeof storedValue, typeof setStoredValue];
}
