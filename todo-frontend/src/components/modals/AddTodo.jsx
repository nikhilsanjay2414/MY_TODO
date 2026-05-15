import React, { act, useState } from "react";
import { useApp } from "../../context/AppContext";
import { COLOR_PAIRS } from "../../assets/colorpairs";
import Labels from "../LabelsGen";
import api from "../../api/axiosForUser";
import { toast } from "react-toastify";
import Spinner from "../Spinner";

const AddTodo = () => {
  const [subTasks, setSubTasks] = useState([]);
  const [subtaskinput, setSubtaskinput] = useState("");
  const [activeLabels, setActiveLabels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setform] = useState( {
    task: "",
    description: "",
    dueDate: "",
    list: "",
  });
  const { lists, modal, todos } = useApp();
  const inputStyle = {
    fontSize: "medium",
    padding: "5px",
    margin: "0",
    borderRadius: "5px",
    border: "1px solid #000",
  };
  const handleChange = (e) =>
    setform({ ...form, [e.target.name]: e.target.value });
  const handleAddTodoSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.post("/api/todos/", {
        task: form.task,
        description: form.description,
        dueDate: form.dueDate,
        labels: activeLabels,
      });
      const todoid = data.todo._id;
      const res2 = await api.put("/api/lists/todo", {
        listid: form.list,
        todoid: todoid,
      });
      const res3 = await api.post("/api/subtasks/", {
        tasks: subTasks,
        todoid: todoid,
      });
      toast.success("todo created Successfully");
      setLoading(false);
      modal.setShowModal(false);
      modal.setModalType("");
      todos.fetchTodos();
    } catch (err) {
      toast.error(err.response?.data?.message || "something went wrong");
    }
  };
  return (
    <>
      <form
        onSubmit={handleAddTodoSubmit}
        style={{
          gap: "15px",
          margin: "20px",
          display: "flex",
          minWidth: "30vw",
          justifyContent: "start",
        }}
        className="flex-vert"
      >
        <h2>Add Todo</h2>
        <div className="flex-vert task addTodoDiv">
          <label htmlFor="task">Task:</label>
          <input
            style={inputStyle}
            value={form.task}
            onChange={handleChange}
            placeholder="task.."
            type="text"
            id="task"
            name="task"
          />
        </div>
        <div className="flex-vert desc addTodoDiv">
          <label htmlFor="description">description:</label>
          <textarea
            style={inputStyle}
            value={form.description}
            onChange={handleChange}
            placeholder="description.."
            id="description"
            name="description"
          />
        </div>

        <div
          className="flex date-and-list add-form-div"
          style={{ alignItems: "baseline", justifyContent: "start" }}
        >
          <div
            className="flex-vert addTodoDiv"
            style={{ display: "flex", justifyContent: "start" }}
          >
            <label>Select Date:</label>
            <input
              type="datetime-local"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className="datetime-input "
            />
          </div>
          <div className="flex-vert addTodoDiv">
            <label htmlFor="list">List:</label>
            <select
              name="list"
              value={form.list}
              onChange={handleChange}
              className="hover"
              id="list"
            >
              <option value="">--Select List--</option>
              {lists.lists.map((list) => (
                <option key={list._id} value={list._id}>
                  {list.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-vert labels addTodoDiv">
          <label htmlFor="labels">labels:</label>
          <Labels
            activeLabels={activeLabels}
            setActiveLabels={setActiveLabels}
            showAdd={false}
            showdelete={false}
          />
        </div>

        <div className="flex-vert subtasks addTodoDiv">
          <label htmlFor="">SubTasks:</label>
          <div
            className="hover"
            style={{
              border: "1px solid #ccc",
              borderRadius: "5px",
              width: "100%",
            }}
          >
            <input
              style={{ ...inputStyle, border: "none", width: "90%" }}
              type="text"
              name="subtask"
              id="subtask"
              value={subtaskinput}
              onChange={(e) => setSubtaskinput(e.target.value)}
            />
            <button
              type="button"
              style={{ cursor: "pointer" }}
              onClick={() => {
                setSubTasks([...subTasks, subtaskinput]);
                setSubtaskinput("");
              }}
            >
              +
            </button>
          </div>
          <ul className="subTasks">
            {subTasks.map((subTask, i) => {
              return (
                <li key={i}>
                  <label>
                    <button disabled className="checkBoxSub"></button>
                    {subTask}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="submit"
          style={{
            border: "1px solid #000",
            padding: "10px",
            borderRadius: "10px",
            background: "#81ED84",
          }}
          className="submit"
        >
         {loading?<Spinner/>:'Add Todo'}
        </button>
      </form>
    </>
  );
};

export default AddTodo;
