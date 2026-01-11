import { useSelector } from "react-redux"
import { useTitle } from "../hooks/useTitle"
import { CartCard } from "../components"


export const Cart = () => {
  useTitle("Cart")
  const cartList =useSelector(state=>state.cartState.cartList);
  const total =useSelector(state=>state.cartState.total);
  // const products = [
  //   {id:1,"name":"headdphone1","price":149,"image":"assests/images/headphones1.jpg"},
  //   {id:2,"name":"headdphone2","price":149,"image":"assests/images/headphones2.jpg"}
  // ]
  return (
    <main>
      <section className="cart">
        <h1>Cart items : {cartList.length}/ ${total}</h1>
        {cartList.map((product)=>(
          <CartCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  )
}
