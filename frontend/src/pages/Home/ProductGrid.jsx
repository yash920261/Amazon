import Product from "./Product";

function ProductGrid({ products}) {
  return (
    <>
      {products.map((product) => {
        return (
          <Product key={product.id} product={product}/>
        );
      })}
    </>
  )
}

export default ProductGrid
