<!-- level- 3 -->
task to do --

1.use post method and send the data from thunder client to body
2.uses of req.param and req.quary 
3.filter the data

make server using #express().
use post method to send the data- in datbase
app.use(express.json())--  ye server ko btayega ki data json type ka hai
app.post("/user",(req,res)=>{
  <!-- ab jo data body se aayega usko store karenge -->
  let data=req.body;
  res.send(data)     --- ese data to send ho jayega lekin undefined aayega
                       --- so we use builtin middleware as express.json()
                       so define first it above.
  console.log(data);
})

Ab thunder client me jao aur path dalo aur method post choose kro
then -- body me jao aur json data dalo like {
  "name":"Abhishek"
}
aur enter maro data send ho jayega aur wo console me bhi dikhega. task1 done

<!-- task2 using req.param -->

req.param humlog use karte hai dynamic routing k lia like filter karne k lia

first send the json array data having the id -- using res.send as shown in code.

now its time to filter using req,para as dynamic routing

so now 
<!-- app.get("/user/:id"--ye id variable hai jisse compare karenge) -->

app.get("/user/:id",(req,res)=>{
 <!-- id req jo hai usko store karenge fir compare karke find karenge -->
 let id=req.param.id;
  <!-- ab filter karenge reqest ko array data k sath id se  -->
  let filterData=array.find((e)=>(e.id==id));
  <!-- ab response send kar demge -->
  res.json(filterData);
})
<!-- ho gya dynamic filter routing -->