const ex=require("express")
const app=ex()
const port=3000;
const path=require("path");
const{v4:uuidv4}=require("uuid")

const methodOverride=require("method-override")
app.use(methodOverride("_method"));
app.use(ex.urlencoded({extended:true}))
app.set("view engine","ejs")

app.set("views",path.join(__dirname, "my"))
app.use(ex.static(path.join(__dirname,"public")))
let posts=[
    {id:uuidv4(),
        name:"apna college",
  content:"i love coding"
    
    },{
        id:uuidv4(),
        name:"shradha khapra",
        content:"i am engineere"
    },
    {id:uuidv4(),
        name:"shivam",
        content:"student"
    }
]
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts})
})
//add new post
app.get("/posts/new",(req,res)=>{
  res.render("new.ejs")
})
app.post("/posts",(req,res)=>{
    let {name,content}=req.body;
    let newId=uuidv4();
    posts.push({name,content,id:newId})
    res.redirect("/posts")
})
//id 

//update
app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    
    let newContent=req.body.content;
    
    let post=posts.find((p)=>id==p.id)
    post.content=newContent;
    console.log(post)
    res.redirect("/posts")
})

//edit
app.get("/posts/:id/edit",(req,res)=>{
    let{id}=req.params;
    console.log(id)
    let post=posts.find((p)=>id==p.id)
    console.log(post)
     if (!post) {
    return res.status(404).send("Post not found");
  }
    res.render("edit.ejs",{post})
})
app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
    console.log(id);
    let post=posts.find((p)=>id==p.id);
    console.log(post);
    if (!post) {
    return res.status(404).send("Post not found");
  }
    res.render("show.ejs",{post});
})

//delete
app.delete("/posts/:id",(req,res)=>{
    let{id}=req.params;
     posts=posts.filter((p)=>id!=p.id)
     console.log(posts);
    res.redirect("/posts")
})

app.listen(port,()=>{
    console.log(`app is listening at ${port}`)
})