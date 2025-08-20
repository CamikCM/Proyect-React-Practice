import './ProductCard.css';

function ProductCard(product) {
  const { id, name, price, image } = product.product;

  const handleBuy = (name) => {
    alert(`Has comprado el producto: ${name}`);
  };

  return (
    <div className="product-card" key={id}>
      <img className='img'src={image} alt={name}/>
      <h2>{name}</h2>
      <p>Precio: ${price}</p>
      <button onClick={() => handleBuy(name)}>Comprar</button>
    </div>
  );
}

export default ProductCard;
