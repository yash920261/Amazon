import Header from "../../components/Header";
import "./HomePage.css";
import { useEffect, useState } from "react";
import ProductGrid from "./ProductGrid";
import { useSearchParams } from "react-router";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../features/products/productSlice";

function HomePage() {
  let products = useSelector(state => state.products.products);
  let dispatch = useDispatch();
  let [searchParams] = useSearchParams();
  let search = searchParams.get('search');
  useEffect(()=>{
    dispatch(fetchProducts({search}));
  }, [search, dispatch]);


  return (
    <>
      <Header/>

      <div className="main">
        <div className="products-grid">
          <ProductGrid products={products}/>
        </div>
      </div>
    </>
  );
}

export default HomePage;
