import express from "express"
import cors from "cors"
const app= express();
app.use(express.json());
app.use(cors());
let users=[
  {
    "id": 1,
    "name": "Alice Smith",
    "email": "alice.smith@example.com",
    "address": "123 Main St, Anytown, USA"
  },
  {
    "id": 2,
    "name": "Bob Johnson",
    "email": "bob.johnson@example.com",
    "address": "456 Oak Ave, Anytown, USA"
  },
  {
    "id": 3,
    "name": "Charlie Brown",
    "email": "charlie.brown@example.com",
    "address": "789 Pine Ln, Anytown, USA"
  },
  {
    "id": 4,
    "name": "Diana Prince",
    "email": "diana.prince@example.com",
    "address": "101 Maple Dr, Anytown, USA"
  },
  {
    "id": 5,
    "name": "Ethan Hunt",
    "email": "ethan.hunt@example.com",
    "address": "202 Birch Rd, Anytown, USA"
  },
  {
    "id": 6,
    "name": "Fiona Gallagher",
    "email": "fiona.gallagher@example.com",
    "address": "303 Cedar Ct, Anytown, USA"
  },
  {
    "id": 7,
    "name": "George Costanza",
    "email": "george.costanza@example.com",
    "address": "404 Elm St, Anytown, USA"
  },
  {
    "id": 8,
    "name": "Hannah Montana",
    "email": "hannah.montana@example.com",
    "address": "505 Spruce Ave, Anytown, USA"
  },
  {
    "id": 9,
    "name": "Ian Malcolm",
    "email": "ian.malcolm@example.com",
    "address": "606 Redwood Ln, Anytown, USA"
  },
  {
    "id": 10,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "address": "707 Willow Dr, Anytown, USA"
  }
]
app.get("/",(req,res)=>{
res.send("Start server")
})
app.get("/data",(req,res)=>{
  res.send(users)
})
app.post("/",(req,res)=>{
  let data=req.body;
  res.send(data);
  console.log(data);
  
  console.log("successfully submited");
  
})
app.listen(8000,()=>{
  console.log("server started");
  
})