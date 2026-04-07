import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let blogPosts = {};

//add middleware for bootstrap css
app.use(express.static("public"));
app.use(bodyParser.urlencoded());

app.listen(port, () => {
    console.log("Server running on port 3000");
})

app.get("/", (req, res) => {
    res.render("index.ejs");
})

app.get("/posts", (req, res) => {
    res.render("posts.ejs", {posts: blogPosts});
})

app.get("/about", (req, res) => {
    res.render("about.ejs");
})

app.get("/contact", (req, res) => {
    res.render("contact.ejs");
})

app.post("/fullPost", (req, res) => {
    res.render("fullPost.ejs", 
    {
        place: req.body.place,
        posts: blogPosts
    });
})

app.post("/submit", (req, res) => {
    let keyName = req.body['title'];
    blogPosts[keyName] = req.body['description'];
    res.render("index.ejs", { success: true });
})

app.post("/posts", (req, res) => {
    const key = Object.keys(req.body)[0];
    blogPosts[key] = req.body[key];
    res.render("posts.ejs", { posts: blogPosts });
});

app.post("/delete", (req, res) => {
    const key = req.body.place;
    delete blogPosts[key];
    res.render("posts.ejs", { posts: blogPosts });
})

