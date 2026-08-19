let todos = [];

// Get all todos
exports.getTodos = (req, res) => {
    res.json(todos);
};

// Add todo
exports.createTodo = (req, res) => {
    const { title } = req.body;

    const newTodo = {
        id: Date.now(),
        title,
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json({
        message: "Todo added successfully",
        todo: newTodo
    });
};

// Update todo
exports.updateTodo = (req, res) => {
    const id = Number(req.params.id);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = true;

    res.json(todo);
};

// Delete todo
exports.deleteTodo = (req, res) => {
    const id = Number(req.params.id);

    todos = todos.filter(t => t.id !== id);

    res.json({
        message: "Todo deleted"
    });
};