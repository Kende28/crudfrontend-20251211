import { useEffect, useState } from "react";
import { Menu } from "./Menu";
import type { Product } from "../interfaces/ProductInterface";

export function ProductDelete() {
  const [products, setProducts] = useState<Product[]>([]);
  const [deleteError, setDeleteError] = useState<string>("");

  const handleTermekDelete = async (id: number) => {
    setDeleteError("");
    if (!Number.isInteger(id) || id <= 0) {
      setDeleteError("Érvénytelen azonosító a törléshez.");
    }
    const res = await fetch(`http://localhost:7778/product/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error("Hiba történt a törlés során.");
    }
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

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
      <h2>Products törlés</h2>
      {deleteError && (
        <span style={{ color: "red", display: "block" }}>{deleteError}</span>
      )}
      <table>
        <tbody>
          {products?.map((product: Product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
              <td>
                <button onClick={() => handleTermekDelete(product.id)}>
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
