const COLORS = require("../models/colors");
const Label = require("../models/Label");
const Todo = require("../models/Todo");
const User = require("../models/User");

const checkLabelNameAvailability = async (req, res, next) => {
  try {
    const userLabelValue = await Label.findOne({
      user: req.user.id,
      value: req.query.name,
    });
    if (userLabelValue)
      return res.status(400).json({ message: "label already exists with that name" });
    next()
  } catch (err) {
    next(err);
  }
};
const createLabel = async (req, res, next) => {
  try {
    const user = req.user;
    const { value, color } = req.body;
    if (!COLORS.includes(color))
      return res.status(400).json({ message: "invalid color ... " });
    const existing = await Label.findOne({ user: req.user._id, value: value });
    if (existing)
      return res.status(400).json({ message: "label already exists with that name" });

    const label = await Label.create({ value, color, user: user._id });
    const upduser = await User.findByIdAndUpdate(user._id, {
      $addToSet: { labels: label.__vid },
    });
    return res.status(200).json({ message: "label created sucessfully", upduser });
  } catch (err) {
    next(err);
  }
};
const getLabelbyValue = async (req, res, next) => {
  try {
    const { value } = req.params.value;
    const reqLabel = await Label.findOne({ user: req.user._id, value });
    return res.status(200).json({ reqLabel });
  } catch (err) {
    next(err);
  }
};
const getLabelbyId = async (req, res, next) => {
  try {
    const label = await Label.findOne({
      user: req.user._id,
      _id: req.params.id,
    });

    return res.status(200).json({ label });
  } catch (err) {
    next(err);
  }
};
const updateLabel = async (req, res, next) => {
  try {
    const updatedLabel = await Label.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { value: req.body.value, color: req.body.color } },
      { new: true }
    );

    if (!updatedLabel) {
      return res
        .status(404)
        .json({ message: "Label not found or not authorized" });
    }
    return res.status(200).json({ message: "updated successfully", updatedLabel });
  } catch (err) {
    next(err);
  }
};
const deleteLabel = async (req, res, next) => {
  try {
    const deletedLabel = await Label.findOneAndDelete({
      user: req.user.id,
      _id: req.params.id,
    });
    await Todo.updateMany(
      { user: req.user.id },
      { $pull: { labels: req.params.id } }
    );
    return res.status(200).json({ message: "deleted successfully" });
  } catch (err) {
    next(err);
  }
};
const getLabels = async (req, res, next) => {
  try {
    const user = req.user;
    const labels = await Label.find({ user: user.id });
    return res.status(200).json({ labels });
  } catch (err) {
    next(err);
  }
};

const getColors = (req, res, next) => {
  try {
    return res.status(200).json({ COLORS });
  } catch (err) {
    next(err);
  }
};
module.exports = {
  checkLabelNameAvailability,
  createLabel,
  getLabelbyValue,
  getLabelbyId,
  updateLabel,
  deleteLabel,
  getLabels,
  getColors,
};
