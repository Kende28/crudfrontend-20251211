import { useEffect, useState } from "react";
import { Menu } from "./Menu";
import type { Product } from "../interfaces/ProductInterface";

export function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch("http://localhost:7778/product");
        if (!res.ok) {
          throw new Error("Hiba történt.");
        }
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };
    loadProducts();
  }, []);

  return (
    <>
      <Menu />
      <h2>Products lista</h2>
      <table>
        <tbody>
          {products?.map((product: Product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
