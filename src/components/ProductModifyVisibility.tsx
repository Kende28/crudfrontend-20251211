import { useEffect, useState } from "react";
import { Menu } from "./Menu";
import type { Product } from "../interfaces/ProductInterface";

export function ProductModifyVisibility() {
  const [products, setProducts] = useState<Product[]>([]);
  const [modifyVisibilityError, setModifyVisibilityError] =
    useState<string>("");

  const handleProductChangeVisibility = async (
    id: number,
    visible: boolean
  ) => {
    try {
      const res = await fetch(`http://localhost:7778/product/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visibility: !visible }),
      });
      if (!res.ok) {
        throw new Error("Hiba történt a módosítás során.");
      }
    } catch (err) {
      setModifyVisibilityError("❌ Hálózati hiba történt!");
      // console.log(err);
    }

    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, visibility: !product.visibility }
          : product
      )
    );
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
      <h2>Products láthatóság változtatása</h2>
      {modifyVisibilityError && (
        <span style={{ color: "red", display: "block" }}>
          {modifyVisibilityError}
        </span>
      )}
      <table>
        <tbody>
          {products?.map((product: Product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
              <td>{product.visibility? 0 : 1}</td>
              <td>
                <button
                  onClick={() =>
                    handleProductChangeVisibility(
                      product.id,
                      product.visibility
                    )
                  }
                >
                  👁️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
