const Sub_Task = require("../models/Sub_Task");
const Todo = require("../models/Todo");

/*{
    tasks=[...],
    todoid
}*/
const addSubtask = async (req, res, next) => {
  let { tasks, todoid } = req.body;
  taskobjects = tasks.map((task) => {
    return {
      task: task.trim(),
      user: req.user._id,
      todo: todoid,
    };
  });
  try {
    const subtasks = await Sub_Task.insertMany(taskobjects);
    const subtaskIds = subtasks.map((subtask) => subtask._id);

    const todo = await Todo.findOneAndUpdate(
      { _id: todoid, user: req.user._id },
       { $addToSet: { subtasks: { $each: subtaskIds } } },
      { new: true }
    );
    if (!todo) {
      await Sub_Task.deleteMany({ _id: { $in: subtaskIds } });
      return res
        .status(400)
        .json({ message: "invalid todoid or unauthorized" });
    }
    return res.status(201).json({ message: "subtask created successfully" });
  } catch (err) {
    console.log(err);
    next(err);
  }
};

const getSubtaskbyId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const subtask = await Sub_Task.findById(id);
    if (!subtask)
      return res.status(400).json({ message: "subtask id invalid!" });
    return res.status(200).json({ subtask });
  } catch (err) {
    next(err);
  }
};

const getAllSubtasksbyTodo = async (req, res, next) => {
  try {
    const todoid = req.params.id;
    const todo = await Todo.findOne({ _id: todoid, user: req.user.id });
    if (!todo) {
      return res
        .status(400)
        .json({ message: "invalid todoid or unauthorized" });
    }
    const subtasks = await Sub_Task.find({ todo: todoid, user: req.user.id });

    return res.status(200).json({ subtasks });
  } catch (err) {
    next(err);
  }
};

const deleteSubtask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deletedSubtask = await Sub_Task.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });
    if (!deletedSubtask) {
      return res.status(400).json({ message: "invalid id or unauthorized" });
    }
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: deletedSubtask.todo, user: req.user.id },
      { $pull: { subtasks: id } }
    );

    return res.status(200).json({ message: "subtask deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// {
//     task:'...'
// }
const changeTaskName = async (req, res, next) => {
  try {
    let { task } = req.body;
    task = task.trim();

    const id = req.params.id;
    const updatedSubtask = await Sub_Task.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { task },
      { new: true }
    );
    if (!updatedSubtask)
      return res.status(400).json({ message: "invalid id or unauthorized" });
    return res
      .status(200)
      .json({ message: "task of subtask changed successfully" });
  } catch (err) {
    next(err);
  }
};


 const calculateProgressPercent = (subtasks) => {
    var val = 0;
    subtasks.forEach((subtask) => {
      if (subtask.completed) val++;
    });
    const len = subtasks.length;
    return (val / len) * 100;
  };

const toggleCompleteSubtask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedSubtask = await Sub_Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      [{ $set: { completed: { $not: "$completed" } } }],
      { new: true }
    );
 
    if (!updatedSubtask)
      return res.status(400).json({ message: "invalid id or unauthorized" });
    const subtasks = await Sub_Task.find({
      todo: updatedSubtask.todo,
      user: req.user._id,
    });


    const allChecked = subtasks.every((subtask) => subtask.completed === true);
    await Todo.findByIdAndUpdate(updatedSubtask.todo, {
      completed: allChecked,
      progressPercent:calculateProgressPercent(subtasks)
    });

    return res.status(200).json({ message: "toggled subtask successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addSubtask,
  getSubtaskbyId,
  getAllSubtasksbyTodo,
  deleteSubtask,
  toggleCompleteSubtask,
  changeTaskName,
};
