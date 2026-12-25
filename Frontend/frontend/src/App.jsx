import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const App = () => {
  const [Data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((response) => {
        setData(response.data)
      });
  }, []);
  return (
    <div>
      {
        Data.map((element,index)=>{
          return(
          <li key={index}>{element.joke}</li>
          )
        })       
      }
    </div>
  );
};

export default App;
