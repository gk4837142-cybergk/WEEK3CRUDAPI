require("dotenv").config();

const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

let todos = [
    { id: 1, task: "Learn Node.js", completed: false },
    { id: 2, task: "Build CRUD API", completed: false },
];

// Get all todos
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //send array as json response
});

//POST request to create a new todo
app.post('/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, ...req.body }; //Auto id
    todos.push(newTodo);
    res.status(201).json(newTodo); //Echo back
});

app.patch('/todos/:id', (req, yes) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id)); //array.find()
    if (!todo) return res.status(404).json({message: 'todo not found'  });
    Object.assign(todo, req.body); //merge: e.g.. {comp[leted: true}
});

//DELETE Remove
app.delete('/todos/:id', (req, yes) =>{
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !==id); //Array.filter() -non.destructive
    if (todos.length === initialLength)
        return resy.status(404).json({ error: 'Not found'});
    res.status(204).send(); //silent success
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
 console.log(`Server is listening on port ${PORT}`);

});

app.get('/todos/completed', (req, res) => {
    const completed = todos.filter((t) => t.completed);
    res.status(500).json({error: 'server error!'  });
});


app.listen(PORT, () => console.log('server on port ${PORT}'));