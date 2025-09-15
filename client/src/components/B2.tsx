import React, { useEffect, useState } from "react";
import { axiosInstance } from "../Demo/http";

interface Product {
  id: number;
  product_name: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
}

export default function B2() {
  const [product, setproduct] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const fetchproduct = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<Product[]>("product");
      setproduct(response.data);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchproduct();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Product list</h2>

      {isLoading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <ul>
          {product.map((a) => (
            <li key={a.id} style={{ marginTop: 8 }}>
              {a.id}. {a.product_name}  - ${a.price} - Quantity: {a.quantity} - Time: {a.created_at}
            
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
