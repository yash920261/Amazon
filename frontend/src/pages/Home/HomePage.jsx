import Header from "../../components/Header";
import "./HomePage.css";
import { useEffect, useState } from "react";
import ProductGrid from "./ProductGrid";
import { useSearchParams } from "react-router";
import apiHelper from "../../utils/api";
import API_URL from "../../utils/apiUrl";

function HomePage() {
  let [products, setProducts] = useState([]);
  let [searchParams] = useSearchParams();
  let search = searchParams.get('search');
  useEffect(()=>{
    function fetchProducts(){
      if(search){
        fetch(`${API_URL}/api/products?search=${search}`, {
          headers: apiHelper()
        })
        .then(res => res.json())
        .then(res=> setProducts(res));
      }else{
        fetch(`${API_URL}/api/products`,{
          headers: apiHelper()
        })
        .then(res => res.json())
        .then(res=> setProducts(res));
      }
    }
    fetchProducts();
  }, [search]);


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
