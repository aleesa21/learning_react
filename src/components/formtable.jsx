import { useEffect, useState } from "react";

export default function Formtable() {
  let [formvalues, setFormvalues] = useState(initialFormValues);

  console.log("this is formtable rendering...");
  return (
    <>
      <Userform formvalues={formvalues} setFormvalues={setFormvalues} />
      <Usertable formvalues={formvalues} setFormvalues={setFormvalues} />
    </>
  );
}





const initialFormValues = {
  email: "",
  username: "",
  password: "",
};




function Userform({ formvalues, setFormvalues }) {
  function onSubmit() {
    createuser(formvalues);
  }
  async function createuser(values) {
    let res;
    try {
      if (values.id) {
        res = await fetch("https://fakestoreapi.com/users/" + values.id, {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
          method: "PUT",
        });
      } else {
        res = await fetch("https://fakestoreapi.com/users", {
          method: "POST",
          headers: { "Content-Type": "Application/json" },
          body: JSON.stringify(values),
        });
      }
      if (!res.ok) {
        throw new Error(await res.text());
      }
      console.log(
        values.username,
        " created sucessfulllllllllllllllllllllllllly",
      );
      setFormvalues(initialFormValues);
    } catch (error) {
      console.log(error);
    }
  }
  console.log("this is userform rendering...");
  return (
    <>
      <div className="form-page">
        <div className="form-card">
          <div>
            <input
              className="input"
              type="email"
              placeholder="Enter  ur Email"
              value={formvalues.email}
              onChange={(e) => {
                setFormvalues((prev) => ({ ...prev, email: e.target.value }));
              }}
            ></input>
          </div>
          <div>
            <input
              className="input"
              type="text"
              placeholder="Enter ur username"
              value={formvalues.username}
              onChange={(e) => {
                setFormvalues((prev) => ({
                  ...prev,
                  username: e.target.value,
                }));
              }}
            ></input>
          </div>
          <div>
            <input
              className="input"
              type="password"
              placeholder="Enter ur password"
              value={formvalues.password}
              onChange={(e) => {
                setFormvalues((prev) => ({
                  ...prev,
                  password: e.target.value,
                }));
              }}
            ></input>
          </div>
          <div>
            <button onClick={onSubmit} className="submit-btn">
              {formvalues.id ? "update" : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Usertable({ formvalues, setFormvalues }) {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  async function fetchusers() {
    try {
      setLoading(true);
      const res = await fetch("https://fakestoreapi.com/users");
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchusers();
  }, []);
  function edituser(user) {
    setFormvalues({
      email: user.email,
      username: user.username,
      password: user.password,
      id: user.id,
    });
  }
  function deleteuser(user) {
    console.log("delete");
  }

  console.log("this is usertable rendering...");
  return (
    <>
      {loading ? (
        <div>Loadinggg.......</div>
      ) : (
        users.map((user) => {
          return (
            <div className="outer-div" key={user.id}>
              <div>{user.name.firstname}</div>
              <button
                onClick={() => {
                  edituser(user);
                }}
                className="submit-btn"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  deleteuser(user);
                }}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          );
        })
      )}
    </>
  );
}
