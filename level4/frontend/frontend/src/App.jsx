import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
const App = () => {
  let [User, setUser] = useState([]);
  let [Name, setName] = useState("");
  let [Email, setEmail] = useState("");
  let [Age, setAge] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:8000/data")

      .then((response) => {
        setUser(response.data);
      });
  }, []);

  let submit = () => {
    axios
      .post("http://localhost:8000/", {
        Name,
        Email,
        Age,
      })
      .then((response) => {
        console.log(response.status);
      });
  };
  return (
    <div>
      {User.map((element, index) => {
        return <p key={index}>{element.name}</p>;
      })}
      <div>
        <input
          value={Name}
          type="text"
          placeholder="Name"
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <input
          value={Email}
          type="text"
          placeholder="Email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          value={Age}
          type="number"
          placeholder="Age"
          onChange={(e) => {
            setAge(e.target.value);
          }}
        />
        <button onClick={submit}>Submit</button>
      </div>
    </div>
  );
};

export default App;
