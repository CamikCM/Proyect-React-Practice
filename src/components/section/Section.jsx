import logo from '../../images/jugador.png'
import product from '../../images/teclado.webp'
import UserCard from '../usercard/UserCard'
import ProductCard from '../productcard/ProductCard'
import './Section.css'

// Usuarios (punto 1)
const users = [
  {id:1, name:'Edwin Lojo', description: 'Desarrollador FullStack', image:logo},
  {id:2, name:'Steffany Wranka', description: 'Desarrollador Frontend', image:logo},
  {id:3, name:'Guillermo Miranda', description: 'Diseñador UX', image:logo}
]

// Productos (punto 2)
const products = [
  {id:1, name:'Laptop', price:1500, image: product},
  {id:2, name:'Teclado Mecánico', price:100, image: product},
  {id:3, name:'Mouse Gamer', price:50, image: product}
]

function Section() {
  return (
    <div className='section'>
      {/* Usuarios */}
      <h2>Usuarios</h2>
      {users.map((user)=>(
        <UserCard key={user.id} user={user}/>
      ))}

      {/* Productos */}
      <h2>Productos</h2>
      {products.map((product)=>(
        <ProductCard key={product.id} product={product}/>
      ))}
    </div>
  )
}

export default Section
