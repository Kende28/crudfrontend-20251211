import { useEffect, useState } from "react";
import { Menu } from "./Menu";
import type { Product } from "../interfaces/ProductInterface";

export function ProductModify() {
  const [products, setProducts] = useState<Product[]>([]);
  const [termekNev, setTermekNev] = useState<string>("");
  const [termekAr, setTermekAr] = useState<number>(0);
  const [termekLeiras, setTermekLeiras] = useState<string>("");
  const [eredmeny, setEredmeny] = useState<string>("");
  const [hibaNev, setHibaNev] = useState<string>("");
  const [hibaAr, setHibaAr] = useState<string>("");
  const [termekId, setTermekId] = useState<number>(0);

  const handleProductUpdateSubmit = async (e: any) => {
    e.preventDefault();
    let ok = true;
    if (!termekNev.trim()) {
      setHibaNev("A név megadása kötelező");
      ok = false;
    }
    if (!termekAr || termekAr <= 0) {
      setHibaAr("Az ár megadása kötelező");
      ok = false;
    }
    if (!ok) return;

    const modifyProduct = {
      name: termekNev,
      price: termekAr,
      description: termekLeiras,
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
      setTermekNev("");
      setHibaNev("");
      setTermekAr(0);
      setHibaAr("");
      setTermekLeiras("");
      setEredmeny("✅ Sikeres módosítás!");
      setProducts((prev) => prev.map((p) => (p.id === termekId ? createdProduct : p)));
    } catch (err) {
      setEredmeny("❌ Hálózati hiba történt!");
      // console.log(err);
    }
  };

  const handleModositasForm = async (product: any) => {
    setTermekNev(product.name);
    setTermekAr(product.price);
    setTermekLeiras(product.description ?? "");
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
      <form onSubmit={handleProductUpdateSubmit}>
        <label>
          Termék név: <br />
          <input
            type="text"
            value={termekNev}
            onChange={(e) => {
              setTermekNev(e.target.value);
              setHibaNev("");
            }}
          />
          {hibaNev && <p style={{ color: "red" }}>{hibaNev}</p>}
        </label>
        <br />
        <label>
          Termék ár: <br />
          <input
            type="number"
            value={termekAr}
            onChange={(e) => {
              setTermekAr(parseInt(e.target.value));
              setHibaAr("");
            }}
          />
          {hibaAr && <p style={{ color: "red" }}>{hibaAr}</p>}
        </label>
        <br />
        <label>
          Termék leírás <br />
          <input
            type="text"
            value={termekLeiras}
            onChange={(e) => {
              setTermekLeiras(e.target.value);
            }}
          />
        </label>
        <br />
        <label>
          Termék Id: <br />
          <input type="number" value={termekId} readOnly />
        </label>
        <br />
        <button type="submit">Termék felvétele</button>
      </form>
      {eredmeny && <p>{eredmeny}</p>}

      <h2>Products lista</h2>

      <table>
        <tbody>
          {products?.map((product: Product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product?.description}</td>
              <td>
                <button onClick={() => handleModositasForm(product)}>⚙️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
