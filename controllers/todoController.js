const Todo = require("../models/Todo");

// Create
exports.createTodo = async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;
    const todo = await Todo.create({ title, description, completed });
    return res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// Read all
exports.getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.json(todos);
  } catch (err) {
    next(err);
  }
};

// Read one
exports.getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    return res.json(todo);
  } catch (err) {
    next(err);
  }
};

// Update
exports.updateTodo = async (req, res, next) => {
  try {
    const updates = req.body;
    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    return res.json(todo);
  } catch (err) {
    next(err);
  }
};

// Delete
exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    return res.json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};
