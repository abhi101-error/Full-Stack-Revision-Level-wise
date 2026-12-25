step1 --- Backend wala hai-------

1. create Backend folder
2. cd Backend -> npm init -y
3.  npm i

--install express--
 npm i express
 --creating server ---
 step 1. add type in package.json--> "type": "module",

 step 2. import express from "express";

 step 3. store expree in variable ...
 let app= express();

 step 3.***Get Method ****

        app.get("/",()=>{
          app.send("hat Bc");
        })
  
also store the package.json ---

 app.get("/api/jokes",(req,res)=>{
  let jokes=[
  {
    "id": 1,
    "joke": "Why did the JSON file break up with the XML file? Because it found someone less complicated!"
  },
  {
    "id": 2,
    "joke": "I told my JSON file a joke... but it didn’t get it because it had no 'sense' key!"
  },
  {
    "id": 3,
    "joke": "Why was the JSON object so calm? Because it always kept its values in order."
  },
  {
    "id": 4,
    "joke": "JSON and JavaScript went on a date. JavaScript said, 'You complete me.'"
  },
  {
    "id": 5,
    "joke": "Why did the JSON array go to therapy? It had too many unresolved references!"
  },
  {
    "id": 6,
    "joke": "I tried to tell a JSON joke, but it wasn’t valid... syntax error at line 3!"
  },
  {
    "id": 7,
    "joke": "Why do developers love JSON? Because it’s easy to 'parse' their feelings."
  },
  {
    "id": 8,
    "joke": "The JSON object refused to share. It said, 'Sorry, I’m not public data!'"
  },
  {
    "id": 9,
    "joke": "I asked JSON for a story. It replied, 'Sorry, I only deal with structured data.'"
  },
  {
    "id": 10,
    "joke": "Why did the JSON file get locked up? Because it was caught in a circular reference!"
  }
]
res.send(jokes)
})

step 4. listen at port 

app.listen(8000,()=>{
  console.log("server started);
})

**** Backend Khatam Bhai ****

################################################################################


$$$ Ab Frontend k bari $$$$$$

*** Open a new terminal ***
create a folder Frontend 
 Cd Frontend 
  
# create Folder using react vite as
-- npm create vite@latest

## now install axios for fetching api --

npm i axios 

#in App.jsx --

import axios from "axios";

const App = () => {

  const [Data, setData] = useState([]);-- for storing data of api esi pr loop chlayenge

## useeffect ka use karke  data fetch kro 

  useeffect(()=>{
    axios.get("/api/jokes") --> 
         .then((response)=>{
          setData(response.data) --> array me data dalenge 
         })
  },[]); -->ak bar chlayega 


*** Ab data access karenge *** 
return(                                                  
  <div>
     {
      Data.map((elem, index)=>{      
        return(
          <li key={index}>{elem.joke}</li> 
        )
      })
     }
  <div>
)
}

---*** ese karoge to data fetch nhi hoga cors policy hota hai jo ki diffrent
        url ko allow nhi karta hai data to access karne k lia ... example --
        diffrent log ko allow nhi karte hai gar me leki apne ghar k logo ko allow karte hai
        ghar me ghusne k lia so  to ab dusro apne gar ka bnate hai --

    vite config me-- jao aur ye kro --
    export default defineConfig({
    server: {
    proxy:{
    "/api": 'http://localhost:8000',--> esse ye hoga ki react ko lagega ye site usi k 
                                        server pr chal rha h eslia ye data fetch ho jayega.
    },
  },
    })

******** so finally tumne backend me api bna k frontend se fetch kr lia ********
################## congrates work has been done ###################################################