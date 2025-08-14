import logo from '../../images/jugador.png'
import './Section.css'

const users = [
  {id:1, name:'Edwin Lojo', description: 'Desarrollador FullStack', image:logo},
  {id:2, name:'Steffany Wranka', description: 'Desarrollador Fronend', image:logo},
  {id:3, name:'Guillermo Miranda', description: 'Diseñador UX', image:logo}
]

function Section() {

  const handleClick=(event)=> {
    console.log (event)
  }

  return (
    <div className='section'>
      {
      users.map((user)=>{
        return (
        <div className='card' key={user.id}>
          <img className= 'img'src={user.image} alt={user.name}/>
          <h1>{user.name}</h1>
          <p>{user.description}</p>
          <button onClick={handleClick}>Agregar</button>
        </div>
        )
      }       
      )} 
    </div>
  
  )
}
export default Section