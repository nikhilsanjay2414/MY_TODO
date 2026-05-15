import React, { act, useState } from "react";
import { useApp } from "../../context/AppContext";
import { COLOR_PAIRS } from "../../assets/colorpairs";
import Labels from "../LabelsGen";
import api from "../../api/axiosForUser";
import { toast } from "react-toastify";

const EditTodo = ({ todo }) => {
  const [subTasks, setSubTasks] = useState(todo.subtasks);
  const [newSubTasks, setNewSubTasks] = useState([]);
  const [subtaskinput, setSubtaskinput] = useState("");
  const [activeLabels, setActiveLabels] = useState(todo.labels.map(label=>label._id));
  const [loading, setLoading] = useState(false);
  const [form, setform] = useState({
    task: todo.task,
    description: todo.description,
    dueDate: todo.dueDate,
    list: todo.lists[0]
  });
  const { lists, modal, todos } = useApp();
  const inputStyle = {
    fontSize: "medium",
    padding: "5px",
    margin: "0",
    borderRadius: "5px",
    border: "1px solid #000",
  };
  const formatDateTimeLocal = (isoString) => {
    const date = new Date(isoString);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 16); // "YYYY-MM-DDTHH:MM"
  };
  const handleChange = (e) =>
    setform({ ...form, [e.target.name]: e.target.value });
  const handleAddTodoSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.put(`/api/todos/${todo._id}`, {
        task: form.task,
        description: form.description,
        dueDate: form.dueDate,
        labels: activeLabels,
      });
      const todoid = todo._id;
      console.log('hello',form.list)
      const res2 = await api.put("/api/lists/todo", {
        listid: form.list,
        todoid: todoid,
      });
      console.log(newSubTasks)
      const res3 = await api.post("/api/subtasks/", {
        tasks: newSubTasks,
        todoid: todoid,
      });
      toast.success("todo updated Successfully");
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
              value={formatDateTimeLocal(form.dueDate)}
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
                setNewSubTasks([...newSubTasks, subtaskinput]);
                setSubtaskinput("");
              }}
            >
              +
            </button>
          </div>
          <ul className="subTasks">
            {subTasks.map((subTask) => {
              return (
                <li key={subTask._id}>
                  <label>
                    <button disabled className="checkBoxSub"></button>
                    {subTask.task}
                  </label>
                </li>
              );
            })}
             {newSubTasks.map((subTask, i) => {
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
          {"Edit Todo"}
        </button>
      </form>
    </>
  );
};

export default EditTodo;
