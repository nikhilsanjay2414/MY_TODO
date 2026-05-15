const List = require("../models/List");
const Sub_Task = require("../models/Sub_Task");
const Todo = require("../models/Todo");
const mongoose = require("mongoose");


const getTodos = async (req, res, next) => {
  try {
    var filters = {};

    if (req.query.list === "All" || !req.query.list) {
      filters = {};
    } else if (req.query.list === "Today") {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const end = new Date();
      end.setHours(23, 59, 59, 999);

      filters.createdAt = { $gte: start, $lte: end };
    } else if (req.query.list === "Yesterday") {
      const yesterdayStart = new Date();
      yesterdayStart.setDate(yesterdayStart.getDate() - 1);
      yesterdayStart.setHours(0, 0, 0, 0);
      const yesterdayEnd = new Date();
      yesterdayEnd.setDate(yesterdayEnd.getDate() - 1);
      yesterdayEnd.setHours(23, 59, 59, 999);
      filters.createdAt = { $gte: yesterdayStart, $lte: yesterdayEnd };
    }else if(req.query.list==='Important'){
      filters.important=true
    }else if (req.query.list==='Due Today'){
        const start = new Date();
      start.setHours(0, 0, 0, 0);
      const end = new Date();
      end.setHours(23, 59, 59, 999);

      filters.dueDate = { $gte: start, $lte: end };

    }
     else {
      //this should be id
      filters.lists = req.query.list;
    }
    if (req.query.search) {
      filters = { ...filters, $text: { $search: req.query.search } };
      console.log("hello");
    }
    var sortFilters = {};
    if (req.query.dueDate) {
      sortFilters.dueDate = Number(req.query.dueDate);
    }
    if (req.query.progressPercent) {
      sortFilters.progressPercent = Number(req.query.progressPercent);
    }
    console.log(sortFilters);
    const Todos = await Todo.find({ user: req.user._id, ...filters })
      .populate([{ path: "subtasks" }, { path: "labels" }, { path: "lists" }])
      .sort(sortFilters);

    res.status(200).json({ Todos });
  } catch (error) {
    next(error);
  }
};
// {
//     task;
//     description;
//     dueDate;
//     labels:

// }
const createTodo = async (req, res, next) => {
  try {
    const { task, description, dueDate, labels } = req.body;

    if (!task || task.trim() === "") {
      return res.status(400).json({ message: "Task title is required" });
    }

    const todo = await Todo.create({
      task: task.trim(),
      description: description?.trim() || "",
      dueDate: dueDate,
      labels: labels,
      user: req.user._id,
    });

    res.status(201).json({ message: "Todo created successfully", todo });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

const getTodobyid = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id).populate([
      { path: "subtasks", select: "task completed -_id" },
      { path: "labels", select: "value -_id" },
      { path: "lists", select: "name -_id" },
    ]);

    res.status(200).json({ todo: todo });
  } catch (error) {
    next(error);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findOne({ _id: id, user: req.user._id });

    if (!todo) {
      return res
        .status(403)
        .json({ message: "Unauthorized or Todo not found" });
    }

    const updatedtodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "updated sucessfully", updatedTodo: updatedtodo });
  } catch (error) {
    next(error);
  }
};

const toggleComplete = async (req, res, next) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findOne({ _id: id, user: req.user._id });

    if (!todo) {
      return res
        .status(403)
        .json({ message: "Unauthorized or Todo not found" });
    }

    const updatedtodo = await Todo.findByIdAndUpdate(
      req.params.id,
      {
        completed: !todo.completed,
        progressPercent: !todo.completed ? 100.0 : 0.0,
      },
      {
        new: true,
      }
    );
    await Sub_Task.updateMany(
      { todo: todo._id, user: req.user._id },
      { completed: !todo.completed }
    );
    res
      .status(200)
      .json({ message: "updated sucessfully", updatedTodo: updatedtodo });
  } catch (err) {
    next(err);
  }
};
const toggleImportant = async (req, res, next) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findOne({ _id: id, user: req.user._id });

    if (!todo) {
      return res
        .status(403)
        .json({ message: "Unauthorized or Todo not found" });
    }

    const updatedtodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { important: !todo.important },
      {
        new: true,
      }
    );

    res
      .status(200)
      .json({ message: "updated sucessfully", updatedTodo: updatedtodo });
  } catch (err) {
    next(err);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findOne({ _id: id, user: req.user._id });

    if (!todo) {
      return res
        .status(403)
        .json({ message: "Unauthorized or Todo not found" });
    }

    const deleteSubtasks = await Sub_Task.deleteMany({
      todo: todo._id,
      user: req.user._id,
    });

    const deleted = await Todo.findByIdAndDelete(req.params.id);

    const updateLists = await List.updateMany(
      { todos: todo._id },
      { $pull: { todos: todo._id } }
    );

    if (!deleted) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json({ message: "Todo deleted" });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  getTodos,
  createTodo,
  getTodobyid,
  updateTodo,
  deleteTodo,
  toggleComplete,
  toggleImportant,
};
