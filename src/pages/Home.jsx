import { useEffect, useState } from "react";
import Form from "../components/form";

export default function Home() {
  let initial_form = {
    username: "",
    password: "",
  };

  let [form, setForm] = useState(initial_form);
  let [users, setUsers] = useState([]);

  console.log("renderingg");

  function validate() {
    console.log("validate running", form);
    Createuser(form);
  }
  async function Createuser(user_data) {
    let res;
    try {
      if (user_data.count) {
        res = await fetch("https://fakestoreapi.com/users/" + user_data.id, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user_data),
        });
      } else {
        res = await fetch("https://fakestoreapi.com/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user_data),
        });
      }
      if (!res.ok) {
        throw new Error(await res.text());
      }
      console.log("sucessfully created user:", user_data.username);
      setForm(initial_form);
    } catch (error) {
      console.log(error);
    }
  }
  async function getAllUser() {
    try {
      let res = await fetch("https://fakestoreapi.com/users");
      if (!res.ok) {
        throw new Error(await res.text());
      }
      let data = await res.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getAllUser();
    console.log("useeffect");
  }, []);

  function edituser(user) {
    setForm({ username: user.username, password: user.password, count: 1 ,id:user.id});
    console.log(form);
  }

  function deleteuser() {}
  return (
    <section id="home">
      <div>
        <input
          type="text"
          className="input"
          placeholder="Enter the username:"
          value={form.username}
          onChange={(e) => {
            setForm({ ...form, username: e.target.value });
          }}
        ></input>
        <input
          type="password"
          className="input"
          placeholder="Enter the password"
          value={form.password}
          onChange={(e) => {
            setForm({ ...form, password: e.target.value });
          }}
        ></input>
        <button onClick={validate}> {form.count?"update":"submit"}</button>
      </div>

      <div className="card-container">
        {users.map((user) => {
          return (
            <div key={user.id} className="card">
              <div className="top"></div>
              <div className="bottom">
                <div className="title">{user.username}</div>
                <div className="price">{user.email}</div>
                <button
                  onClick={() => {
                    edituser(user);
                  }}
                >
                  edit
                </button>
                <button onClick={deleteuser}>delete</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
