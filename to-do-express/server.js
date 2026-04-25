const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/test")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// schema
const TodoSchema = new mongoose.Schema({
  
  name: String,
  action:String,
});

const Todo = mongoose.model("todos", TodoSchema);

// routes

app.get("/", (req, res) => {
  res.send("Server is working");
});

// add todo
app.post("/api/todos", async (req, res) => {
   

  const todo = new Todo({
    name: req.body.name,
    action: req.body.action,

  });
 
  await todo.save();
  res.json(todo);
});

// get todos
app.get("/api/todos", async (req, res) => {
  console.log("GET TODO WORKS");
  const todos = await Todo.find();
  console.log(todos);
  res.json(todos);
});

// run server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});