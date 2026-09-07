import Product from "./Product";

function ProductGrid({fetchCartItems, products}) {
  return (
    <>
      {products.map((product) => {
        return (
          <Product key={product.id} fetchCartItems={fetchCartItems} product={product}/>
        );
      })}
    </>
  )
}

export default ProductGrid
