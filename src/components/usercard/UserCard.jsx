import { useState } from 'react'

function UserCard(user) {
  const {id, name, description, image} = user.user
    const [isAdd, setIsAdd] = useState(false);

    const handleClick=(name)=> {
      setIsAdd(true)
      alert (`hola ${name}, has sido agregado a la lista de usuarios`)
  }
    
  return (
        <div className='card' key={id}>
          <img className='img'src={image} alt={name}/>
          <h1>{name}</h1>
          <p>{description}</p>
          <button onClick={()=>handleClick(name)}>{isAdd? 'Agregado':'Agregar'}</button>
        </div>
  )
}

export default UserCard