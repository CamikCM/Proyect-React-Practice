import { useState } from 'react';

function Contador() {
    const [contador, setContador] = useState(5);

    return (
        <div>
            <p> Contador : {contador} </p>
            <button 
                onClick={()=> setContador(contador + 5)}>
                CONTAR
            </button>
        </div>
    )
}

export default Contador;

