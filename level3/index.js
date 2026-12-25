import express from "express";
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

let app= express();

app.use(express.json()) // middleware used to convert the data in json

app.get("/",(req,res)=>{
  res.send("hello server")
})
app.post("/about",(req,res)=>{
  let body= req.body;
  res.send(body)
  console.log(body);
  
})

app.get("/jokes",(req,res)=>{
  
  res.json(jokes)
})

app.get("/jokes/:id",(req,res)=>{
  let id=req.params.id;
  console.log(id);
  
  let filterData=jokes.find((e)=>(e.id==id))
  res.json(filterData)
})


app.listen(8000,()=>{
  console.log("server started");
  
})
