import { useTitle } from "../hooks/useTitle"
import {ProductCard} from "../components"


export const Home = () => {
    useTitle("Home")
  const products = [
    {"id":1,"name":"headphone1","price":149,"image":"/assests/images/headphones1.jpg"},
    {"id":2,"name":"headphone2","price":149,"image":"/assests/images/headphones2.jpg"},
    {"id":3,"name":"headphone3","price":149,"image":"/assests/images/headphones3.jpg"},
    {"id":4,"name":"headphone4","price":149,"image":"/assests/images/headphones4.jpg"},
    {"id":5,"name":"headphone5","price":149,"image":"/assests/images/headphones5.jpg"},
    {"id":6,"name":"headphone6","price":149,"image":"/assests/images/headphones6.png"},
  ]
  return (
    <main>
      <section className="products">
       {products.map((product)=>(
          <ProductCard key={product.id} product={product} />
       ))}
        
      </section>
    </main>
  )
}
