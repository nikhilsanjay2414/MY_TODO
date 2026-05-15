import React from "react";

import { useApp } from "../context/AppContext";
import { COLOR_PAIRS } from "../assets/colorpairs";
import api from "../api/axiosForUser";
import { toast } from "react-toastify";
import { useState } from "react";
import Dropdown from "./Dropdown";
import Spinner from "./Spinner";
import StarIcon from "@mui/icons-material/Star";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
const TodoList = ({ activeList }) => {
  const { modal, todos, utils } = useApp();
  const PROGRESS_COLORS = {
    0: "#FF6B6B", // 0–20%
    20: "#FFA94D", // 21–40%
    40: "#FFE066", // 41–60%
    60: "#B0F2B6", // 61–80%
    80: "#81ED84", // 81–100%
  };
  const handleToggleSubtask = async (id) => {
    try {
      const res = await api.patch(`/api/subtasks/${id}/toggle`);
      todos.fetchTodos();
    } catch (error) {
      toast.error("something went wrong");
    }
  };
  const handleToggleTodo = async (id) => {
    try {
      const res = await api.patch(`/api/todos/${id}/toggle`);

      todos.fetchTodos();
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  };
  const toggleImportant = async (id) => {
    try {
      const res = await api.patch(`/api/todos/${id}/toggle/imp`);

      todos.fetchTodos();
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  };
  const isDueToday = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);

    return (
      today.getFullYear() === due.getFullYear() &&
      today.getMonth() === due.getMonth() &&
      today.getDate() === due.getDate()
    );
  };

  const setColor = (p) => {
    if (p >= 0 && p < 30) return "#FF6B6B"; // Bright Coral Red
    if (p >= 30 && p < 50) return "#FFA94D"; // Bright Orange
    if (p >= 50 && p < 70) return "#FFEB57"; // Bright Yellow
    if (p >= 70 && p < 80) return "#C5EC67"; // Vibrant Chartreuse
    if (p >= 80 && p < 100) return "#A2E858"; // Bright Leaf Green
    return "#81ED84"; // Final soft green ✅
  };
  return (
    <>
      <ul className="todos">
        <button
          className="add-new-task"
          onClick={() => {
            modal.setShowModal(!modal.showModal);
            modal.setModalType("add-todo");
          }}
        >
          + Add new task
        </button>

        {todos.todos.length !== 0 && !todos.isFetching ? (
          todos.todos.map((todo) => {
            return (
              <li
                key={todo._id}
                className="todo"
                style={{ background: todo.completed ? "#F0FFF0" : "white" }}
              >
                <div className="progressContainer">
                  <div
                    className="progressBar"
                    style={{
                      background: setColor(todo.progressPercent),
                      width: `${todo.progressPercent}%`,
                    }}
                  ></div>
                </div>

                <div className="tasksContainer">
                  <div className="tasksContainerTop">
                    <div className="tasksContainerTopLeft">
                      <label className="mainTaskLabel">
                        <button
                          onClick={() => {
                            handleToggleTodo(todo._id);
                          }}
                          className={`checkBoxMain ${
                            todo.completed ? "check" : ""
                          }`}
                        ></button>
                        {todo.task}
                      </label>
                      <ul className="labels">
                        {todo.labels.map((label) => (
                          <li
                            style={{
                              background: label.color,
                              border: `2px solid ${COLOR_PAIRS[label.color]}`,
                              height: "fit-content",
                              gap: "5px",
                            }}
                            key={label._id}
                          >
                            {label.value}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="cont flex " style={{gap:'5px'}}>
                      {isDueToday(todo.dueDate) && !todo.completed && (
                        <span
                          style={{
                            backgroundColor: "#ffdddd",
                            color: "red",
                            padding: "2px 6px",
                            borderRadius: "8px",
                            fontSize: "0.8rem",
                            marginLeft: "10px",
                          }}
                        >
                          Due Today
                        </span>
                      )}
                      <button
                        className="starContainer"
                        onClick={() => toggleImportant(todo._id)}
                      >
                        {todo.important ? (
                          <StarIcon sx={{ color: "#FFD700", stroke: "#222" }} />
                        ) : (
                          <StarIcon
                            sx={{ color: "transparent", stroke: "#222" }}
                          />
                        )}
                      </button>
                      <Dropdown todo={todo} />
                    </div>
                  </div>

                  <ul
                    className="subTasks"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(350px, 1fr))",
                      gap: "10px",
                    }}
                  >
                    {todo.subtasks.map((subtask) => {
                      return (
                        <li>
                          <label>
                            <button
                              className={`checkBoxSub ${
                                subtask.completed ? "check" : ""
                              }`}
                              onClick={() => {
                                handleToggleSubtask(subtask._id);
                              }}
                            ></button>
                            {subtask.task}
                          </label>
                        </li>
                      );
                    })}

                    <li>
                      <label className="addTasklabel">+ add new subtask</label>
                    </li>
                  </ul>
                </div>

                <div className="dueDateLabel">
                  {utils.formatIsoToReadableDate(todo.dueDate)}
                </div>
              </li>
            );
          })
        ) : (
          <div style={styles.container}>
            <p style={styles.icon}>📭</p>
            <h3>No todos available</h3>
            {activeList.name !== "Yesterday" && (
              <p>You're all caught up. Add a new task to get started!</p>
            )}
          </div>
        )}
      </ul>
    </>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#555",
    fontFamily: "sans-serif",
  },
  icon: {
    fontSize: "40px",
    marginBottom: "10px",
  },
};

export default TodoList;
