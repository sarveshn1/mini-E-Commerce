function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <button onClick={() => addToCart(product)} style={{backgroundColor:"yellow", border:"none", padding:"10px", borderRadius:"5px", cursor:"pointer",color:"black"}}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;