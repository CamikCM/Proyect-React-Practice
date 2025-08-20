import { useState } from 'react';

function Formulario() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    direccion: '',
    telefono: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Formulario enviado con éxito ✅
Nombre: ${formData.nombre}
Email: ${formData.email}
Dirección: ${formData.direccion}
Teléfono: ${formData.telefono}`);
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <h2>Formulario de Registro</h2>
      <input 
        type="text" 
        name="nombre" 
        placeholder="Nombre completo" 
        onChange={handleChange} 
        required
      />
      <input 
        type="email" 
        name="email" 
        placeholder="Correo electrónico" 
        onChange={handleChange} 
        required
      />
      <input 
        type="text" 
        name="direccion" 
        placeholder="Dirección" 
        onChange={handleChange} 
        required
      />
      <input 
        type="tel" 
        name="telefono" 
        placeholder="Teléfono" 
        onChange={handleChange} 
        required
      />
      <button type="submit">Enviar</button>
    </form>
  );
}

export default Formulario;
