import Banner from "../components/Banner"
import Productlist from "./Productlist"
import ContactForm from "../components/ContactForm"

const Homepage = () => {
  
  return (
    <>

    <Banner/>
    <Productlist isHome={true}/>
    <ContactForm/>
    

    
    </>
  )
}

export default Homepage