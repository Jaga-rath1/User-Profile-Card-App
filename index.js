let express = require("express");
let app = express();
let port = 3000;
let path = require("path");
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"public")));
app.listen(port,()=>{
    console.log("Listening Bro");
});
app.post("/register",(req,res)=>{
    console.log("Processing......");
    let{name,age,profession,bio} = req.body;
    res.render("card.ejs",{name,age,profession,bio});
});