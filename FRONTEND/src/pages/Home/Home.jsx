
import Header from '../../components/Header/Header'
import Adoption from "../../components/AdoptionJourney/Adoption"
import Testimonial from "../../components/Testimonial/Testimonial"

import PetCards from "../../components/PetCard/petCard"


const Home = () => {
  return (
  <>
     <Header />
     <Adoption />
     <Testimonial />
     <PetCards />
  </>
  )
}

export default Home