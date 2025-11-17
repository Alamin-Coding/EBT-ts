"use client"
import { title } from "@/components/primitives";
import ProductCard from "@/components/ProductCard";
import { useGetProductsQuery } from "@/services/products";
import { Product } from "@/types";

export default function ShopPage() {
  const {isError, isLoading, isFetching, data} = useGetProductsQuery('')

  if (isLoading) return <p>Loading....</p>


  console.log(data);
  

  return (
    <div>
      <h1 className={ `text-white bg-black text-4xl mb-5`}>Shop</h1>

      <div className="container">
        <div className="grid grid-cols-4 gap-6">
          {data?.products?.map((product:Product) => <ProductCard product={product}  />)}
          {isFetching && <p>Data Fetching...</p>}
        </div>
      </div>
    </div>
  );
}
