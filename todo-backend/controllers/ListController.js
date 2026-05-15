const List = require("../models/List");
const { findById, findOneAndDelete } = require("../models/Sub_Task");
const Todo = require("../models/Todo");
const User = require("../models/User");

const createList = async (req, res, next) => {
  // {
  //     name:'...',
  //     todos:[...,...] || []
  // }

  try {
    const { name, todos = [] } = req.body;
    const nameTaken = await List.findOne({ name,todos:[], user: req.user.id });
    if (nameTaken) return res.status(400).json({ message: "name taken" });
    const createdList = await List.create({ name, todos, user: req.user.id });
    if (!(!Array.isArray(todos) || todos.length === 0)) {
      await Todo.updateMany(
        { _id: { $in: todos }, user: req.user.id },
        { $addToSet: { lists: createdList._id } }
      );
    }

    return res.status(201).json({ message: "list created successfully" });
  } catch (err) {
    next(err);
  }
};

const getAllLists = async (req, res, next) => {
  try {
    const lists = await List.find({ user: req.user._id });
    return res.status(200).json({ lists });
  } catch (err) {
    next(err);
  }
};

const getListByName = async (req, res, next) => {
  // {
  //     params : id
  // }
  try {
    const list = await List.findOne({
      user: req.user._id,
      name: req.params.name,
    }).populate({
      path: "todos",
      populate: [{ path: "subtasks" }, { path: "labels" }],
    });
    if (!list) return res.status(404).json({ message: "not found" });
    return res.status(200).json({ list });
  } catch (err) {
    next(err);
  }
};

const getListById = async (req, res, next) => {
  // {
  //     params:id
  // }
  try {
    const list = await List.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate({
      path: "todos",
      populate: [{ path: "subtasks" }, { path: "labels" }],
    });
    if (!list) return res.status(404).json({ message: "not found" });
    return res.status(200).json({ list });
  } catch (err) {
    next(err);
  }
};

const addTodotoList = async (req, res, next) => {
  /*{
        listid:
        todoid:
        
    }*/
  try {
    const { listid, todoid } = req.body;
    const list = await List.findOne({ _id: listid, user: req.user._id });
    if (!list) {
      return res
        .status(404)
        .json({ message: "list not found or unauthorized" });
    }

    // if (list.todos.includes(todoid)) {
    //  res
    //     .status(400)
    //     .json({ message: "the todo is already in the list" });
    // }
    await List.updateOne(
      { _id: listid, user: req.user._id },
      { $addToSet: { todos: todoid } }
    );
    await Todo.updateOne(
      { _id: req.body.todoid, user: req.user._id },
      { $addToSet: { lists: listid } }
    );
    return res.status(200).json({ message: "added successfully" });
  } catch (err) {
    console.log(err)
    next(err);
  }
};

const changeListName = async (req, res, next) => {
  // {id:params'...',name:'...'}
  try {
    const {  name } = req.body;
    const id=req.params.id
    const updatedList = await List.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { name },
      { new: true }
    );
    if (!updatedList)
      return res.status(404).json({ message: "list not found" });
    res
      .status(200)
      .json({ message: "changed the name successfully", updatedList });
  } catch (err) {
    next(err);
  }
};

const deleteList = async (req, res, next) => {
  // {
  // params: id
  // }
  try {
    const id = req.params.id;
    const deletedList = await List.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });
    if (!deletedList) {
      return res
        .status(404)
        .json({ message: "List not found or unauthorized" });
    }
    res.status(200).json({ message: "deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createList,
  addTodotoList,
  changeListName,
  deleteList,
  getListById,
  getListByName,
  getAllLists,
};
