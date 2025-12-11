import { useState } from "react";
import { Menu } from "./Menu";

export function ProductAdd() {
  const [termekNev, setTermekNev] = useState<string>("");
  const [termekAr, setTermekAr] = useState<number>(0);
  const [termekLeiras, setTermekLeiras] = useState<string>("");
  const [eredmeny, setEredmeny] = useState<string>("");
  const [hibaNev, setHibaNev] = useState<string>("");
  const [hibaAr, setHibaAr] = useState<string>("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    let ok = true;
    if (!termekNev.trim()) {
      setHibaNev("A név megadása kötelező");
      ok = false;
    }
    if ( !termekAr || termekAr <= 0) {
      setHibaAr("Az ár megadása kötelező");
      ok = false;
    }
    if (!ok) return;

    const newProduct = {
      name: termekNev,
      price: termekAr,
      description: termekLeiras,
    };
    try {
      const res = await fetch("http://localhost:7778/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });
      if (!res.ok) {
        setEredmeny("❌ Hiba történt a felvétel során");
        throw new Error("Hiba történt a felvétel során.");
      }
      const createdProduct = await res.json();
      console.log(createdProduct);
      setTermekNev(""); setHibaNev("");
      setTermekAr(0); setHibaAr("");
      setTermekLeiras("");
      setEredmeny("✅ Sikeres felvétel!");
    } catch (err) {
      setEredmeny("❌ Hálózati hiba történt!");
      // console.log(err);
    }
  };

  return (
    <>
      <Menu />
      <h2>Products felvétel</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Add meg a termék nevét: <br />
          <input
            type="text"
            value={termekNev}
            onChange={(e) => {setTermekNev(e.target.value)
              setHibaNev("")
            }}
          />
          {hibaNev && <p style={{ color: "red" }}>{hibaNev}</p>}
        </label>
        <br />
        <label>
          Add meg a termék árát: <br />
          <input
            type="number"
            value={termekAr}
            onChange={(e) => {setTermekAr(parseInt(e.target.value))
              setHibaAr("")
            }}
          />
          {hibaAr && <p style={{ color: "red" }}>{hibaAr}</p>}
        </label>
        <br />
        <label>
          Add meg a termék leírását: <br />
          <input type="text" value={termekLeiras} onChange={(e) => {setTermekLeiras(e.target.value)}}/>
        </label>
        <br />
        <button type="submit">Termék felvétele</button>
      </form>
      {eredmeny && <p>{eredmeny}</p>}
    </>
  );
}
