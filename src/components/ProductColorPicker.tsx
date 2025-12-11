import { useEffect, useState } from "react";
import { Menu } from "./Menu";
import type { Product } from "../interfaces/ProductInterface";

export function ProductColorPicker() {
  const [products, setProducts] = useState<Product[]>([]);
  const [eredmeny, setEredmeny] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [termekId, setTermekId] = useState<number>(0);
  const [termekNev, setTermekNev] = useState<string>("");

  const handleColorUpdateSubmit = async (e: any, colour: string) => {
    e.preventDefault();

    const modifyProduct = {
      color: colour,
    };
    try {
      const res = await fetch(`http://localhost:7778/product/${termekId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(modifyProduct),
      });
      if (!res.ok) {
        setEredmeny("❌ Hiba történt a módosítás során");
        throw new Error("Hiba történt a módosítás során.");
      }
      const createdProduct = await res.json();
      console.log(createdProduct);
      setEredmeny("✅ Sikeres módosítás!");
      setProducts((prev) =>
        prev.map((p) => (p.id === termekId ? createdProduct : p))
      );
    } catch (err) {
      setEredmeny("❌ Hálózati hiba történt!");
      // console.log(err);
    }
  };

  const handleColorForm = async (product: any) => {
    setColor(product.color);
    setTermekNev(product.name);
    setTermekId(product.id);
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
      <div>
        <button
          style={{ background: "red", width: 100, height: 100 }}
          onClick={(e) => handleColorUpdateSubmit(e, "red")}
        ></button>
        <button
          style={{ background: "green", width: 100, height: 100 }}
          onClick={(e) => handleColorUpdateSubmit(e, "green")}
        ></button>
        <button
          style={{ background: "blue", width: 100, height: 100 }}
          onClick={(e) => handleColorUpdateSubmit(e, "blue")}
        ></button>
        <button
          style={{ background: "yellow", width: 100, height: 100 }}
          onClick={(e) => handleColorUpdateSubmit(e, "yellow")}
        ></button>
        <button
          style={{ background: "purple", width: 100, height: 100 }}
          onClick={(e) => handleColorUpdateSubmit(e, "purple")}
        ></button><br />
        <input type="text" value={termekNev} style={{ color: color }} />
        {eredmeny && <p>{eredmeny}</p>}
      </div><br />

      <table>
        <tbody>
          {products?.map((product: Product) => (
            <tr key={product.id} style={{ strokeColor: product.color }}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product?.description}</td>
              <td>
                <button onClick={() => handleColorForm(product)}>🖌️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
