import { useEffect, useState } from "react";

export default function Fetchprod() {
  let [products, setProducts] = useState([]);
  let [formvaulues, setFormvalues] = useState([]);
  async function fetchproduct() {
    let res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    setProducts(data);
    console.log(data);
  }
  useEffect(() => {
    fetchproduct();
    console.log("useeffect");
  }, []);
  console.log("rendering");
  function validate() {
    console.log(formvaulues);
    createuser();
  }
  async function createuser() {
    try {
      let res = await fetch("https://fakestoreapi.com/users", {
        method: "POST",
        body: JSON.stringify(formvaulues),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        throw new Error(await res.text(data));
      }
      let data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="form-container">
        <div>
          <input
            className="input"
            type="text"
            onChange={(e) =>
              setFormvalues((prev) => ({ ...prev, username: e.target.value }))
            }
            placeholder="Enter ur username"
          ></input>
        </div>
        <div>
          <input
            type="text"
            className="input"
            onChange={(e) => {
              setFormvalues((prev) => ({ ...prev, password: e.target.value }));
            }}
            placeholder="Enter ur password"
          ></input>
        </div>
        <div>
          <button className="submit-btn" onClick={validate}>
            Submit
          </button>
        </div>
      </div>

      <div className="card-container">
        {products.map((item) => {
          return (
            <div key={item.id} className="card">
              <div className="top-card">
                <img
                  className="image-card"
                  src={item.image}
                  alt={item.title}
                ></img>
              </div>
              <div className="bottom-card">
                <div className="">{item.category}</div>
                <div className="">{item.title}</div>
                <div className="">{item.rating.rate}</div>
                <div className="">{item.price}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
