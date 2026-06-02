import { useState } from "react";

export default function Form() {
  let [formvalues, setFormvalues] = useState({
    username: "",
    email: "",
    password: "",
    phoneno: "",
  });
  let [formerrors, setFormerrors] = useState({
    u_err: "",
    e_err: "",
    p_err: "",
    ph_err: "",
  });
  function validate() {
    if (!formvalues.username) {
      setFormerrors((prev) => ({ ...prev, u_err: "username cannot be empty" }));
    }
    if (!formvalues.email) {
      setFormerrors((prev) => ({ ...prev, e_err: "email cannot be empty" }));
    }
    if (!formvalues.password) {
      setFormerrors((prev) => ({ ...prev, p_err: "password cannot be empty" }));
    }
    if (!formvalues.phoneno) {
      setFormerrors((prev) => ({
        ...prev,
        ph_err: "phone no cannot be empty",
      }));
    } else {
      console.log(formvalues);
    }
  }
  return (
    <>
      <div className="">
        <div>
          <input
            className="input"
            type="text"
            placeholder="Enter ur username"
            onChange={(e) => {
              setFormvalues({ ...formvalues, username: e.target.value });
            }}
          ></input>
          <div className="error">{formerrors.u_err}</div>
        </div>

        <div>
          <input
            className="input"
            type="text"
            placeholder="Enter ur email"
            onChange={(e) => {
              setFormvalues({ ...formvalues, email: e.target.value });
            }}
          ></input>
          <div className="error">{formerrors.e_err}</div>
        </div>

        <div>
          <input
            className="input"
            type="password"
            placeholder="Enter ur password"
            onChange={(e) => {
              setFormvalues({ ...formvalues, password: e.target.value });
            }}
          ></input>
          <div className="error">{formerrors.p_err}</div>
        </div>

        <div>
          <input
            className="input"
            type="number"
            placeholder="Enter ur phone no"
            onChange={(e) => {
              setFormvalues({ ...formvalues, phoneno: e.target.value });
            }}
          ></input>
          <div className="error">{formerrors.ph_err}</div>
        </div>

        <div>
          <button onClick={validate} className="submit-btn">
            Submit
          </button>
        </div>
      </div>
    </>
  );
}
