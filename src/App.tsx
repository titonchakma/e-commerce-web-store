import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import Homepage from './pages/Homepage';
import Productlist from './pages/Productlist';
import Layout from './layout/Layout';
import ProductInfo, { ProductLoader } from './pages/ProductInfo';
import { ContextProvider } from './context/ContextProps';
import ProductCategory from './pages/ProductCategory';
import FilterCategory,{CategoryLoader} from './pages/FilterCategory';



function App() {
 
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Layout />}>
        <Route index element={<Homepage />} />
        <Route path='/products' element={<Productlist isHome={false} />} />
        <Route path='/products/:id' element={<ProductInfo />} loader={ProductLoader} />
        <Route path='/category' element={<ProductCategory/>}/>
        <Route path='/category/:category' element={<FilterCategory/>} loader={CategoryLoader}/>

      </Route>
    )
  );

  return <ContextProvider>
    <RouterProvider router={router} />
    </ContextProvider> ;
}

export default App;

