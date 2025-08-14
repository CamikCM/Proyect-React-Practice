import logo from '../../images/jugador.png'
import UserCard from '../usercard/UserCard'
import './Section.css'


const users = [
  {id:1, name:'Edwin Lojo', description: 'Desarrollador FullStack', image:logo},
  {id:2, name:'Steffany Wranka', description: 'Desarrollador Fronend', image:logo},
  {id:3, name:'Guillermo Miranda', description: 'Diseñador UX', image:logo}
]

function Section() {
  return (
    <div className='section'>
      {
      users.map((user)=>{
        return (
          <UserCard key={user.id} user={user}/>
        ) 
      }       
      )} 
    </div>
  
  )
}
export default Section