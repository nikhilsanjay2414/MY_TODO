import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useRef } from "react";
import { useApp } from "../context/AppContext";

import SearchIcon from "../assets/searchicon.svg";
import { COLOR_PAIRS } from "../assets/colorpairs";

import api from "../api/axiosForUser";
import Modal from "../components/Modal";
import AddLabel from "../components/modals/AddLabel";
import AddTodo from "../components/modals/AddTodo";
import Labels from "../components/LabelsGen";
import EditTodo from "../components/modals/EditTodo";

import ScheduleIcon from "@mui/icons-material/Schedule";
import TodoList from "../components/TodoList";
import DonutLargeIcon from "@mui/icons-material/DonutLarge";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";
import SouthIcon from "@mui/icons-material/South";
import NorthIcon from "@mui/icons-material/North";

function Dashboard() {
  const inputRef = useRef(null);
  const { modal, auth, lists, colors, labels, todos } = useApp();
  const [activeList, setActiveList] = useState({ id: "All", name: "All" });
  const [isAsc, setAsc] = useState();
  const [sortByUrgent, setSortByUrgent] = useState(false);
  const [sortByComplete, setSortByComplete] = useState(false);
  const [sortOptions, setSortOptions] = useState({});
  const [showAddList, setShowAddList] = useState(false);
  const [activeLabels, setActiveLabels] = useState([]);
  const [addinput, setaddinput] = useState("");
  const [isListLoading, setListLoading] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  if (!token) navigate("/login");
  const defaultLists = ["All", "Today", "Yesterday", "Important",'Due Today'];

  useEffect(() => {
    const sort = {};
    if (sortByComplete) sort.progressPercent = isAsc ? 1 : -1;
    if (sortByUrgent) sort.dueDate = isAsc ? 1 : -1;

    console.log("🚀 Sorted by", sort);
    todos.setSorts(sort);
    todos.setSort(sort);

    setSortOptions(sort);
  }, [isAsc, sortByUrgent, sortByComplete]);
  useEffect(() => {
    const run = async () => {
      setListLoading(true);
      await auth.fetchUser();
      await labels.fetchLabels();
      await colors.fetchColors();
      await todos.fetchTodos();

      await lists.fetchLists();
      setListLoading(false);
    };
    run();
  }, []);

  const handleListChange = (e) => {
    setActiveList({ id: e.target.dataset.id, name: e.target.dataset.name });
    todos.setfilters({ ...todos.filters, list: e.target.dataset.id });
  };
  const handleAddListSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/lists/", { name: addinput });
      setaddinput("");
      lists.fetchLists();
      setShowAddList(!showAddList);
      toast.success(res.data?.message);
    } catch (err) {
      // console.log(err);
      toast.error(err.response?.data?.message || "something went wrong");
      setShowAddList(!showAddList);
    }
  };

  return (
    <>
      <div className="dashboard-container">
        <div className="SideMenu">
          <div className="SideMenu-wrapper">
            <div className="YourLists">
              <h3>Your List</h3>
              <ul>
                {defaultLists.map((list) => (
                  <li
                    onClick={handleListChange}
                    className={activeList.id === list ? "activeList" : ""}
                    data-id={list}
                    data-name={list}
                  >
                    {list}
                    <span>{activeList.id === list && todos.todos.length}</span>
                  </li>
                ))}

                <br/>
                {isListLoading ? (
                  <Stack spacing={1}>
                    <Skeleton variant="text" width={210} height={40} />
                    <Skeleton variant="text" width={210} height={40} />
                    <Skeleton variant="text" width={210} height={40} />
                  </Stack>
                ) : (
                  lists.lists.map((list) => {
                    return (
                      <li
                        onClick={handleListChange}
                        className={
                          activeList.id === list._id ? "activeList" : ""
                        }
                        data-name={list.name}
                        data-id={list._id}
                        key={list._id}
                      >
                        {list.name}
                        <span>
                          {activeList.id === list._id && todos.todos.length}
                        </span>
                      </li>
                    );
                  })
                )}
                <li
                  style={{
                    cursor: "pointer",
                    opacity: 0.7,
                    display: showAddList ? "none" : "block",
                  }}
                  onClick={() => {
                    setShowAddList(!showAddList);
                  }}
                >
                  + add new list
                </li>

                <li style={{ display: !showAddList ? "none" : "block" }}>
                  <form className="flex" onSubmit={handleAddListSubmit}>
                    <input
                      type="text"
                      ref={inputRef}
                      style={{
                        all: "unset",
                        borderBottom: "1px solid #4A4949",
                        width: "50%",
                        fontSize: "medium",
                        cursor: "text",
                      }}
                      name="newListName"
                      value={addinput}
                      onChange={(e) => setaddinput(e.target.value)}
                      placeholder="list name"
                    />
                    <button style={{ cursor: "pointer" }} type="submit">
                      +
                    </button>
                  </form>
                </li>
              </ul>
            </div>

            <div className="YourLabels">
              <h3>Your Labels</h3>

              <Labels
                activeLabels={activeLabels}
                setActiveLabels={setActiveLabels}
                showAdd={true}
                showdelete={true}
              />
            </div>
          </div>
        </div>

        <div className="MainSection box">
          <h2>
            📋 Your todo list{" "}
            <span style={{ fontSize: "1.4rem", fontWeight: "400" }}>
              {" "}
              / {activeList.name}
            </span>
          </h2>

          <div className="searchandSort">
            <div className="sortandlabels">
              <div className="sort">
                <ScheduleIcon
                  onClick={() => {
                    setSortByUrgent(!sortByUrgent);
                  }}
                  sx={{
                    color: sortByUrgent ? "#4A4949" : "#868686",
                    fontSize: sortByUrgent ? "1.8rem" : "1.5rem",
                    transition: "all 0.1s ease",
                  }}
                />

                <DonutLargeIcon
                  onClick={() => {
                    setSortByComplete(!sortByComplete);
                  }}
                  sx={{
                    color: sortByComplete ? "#4A4949" : "#868686",
                    fontSize: sortByComplete ? "1.8rem" : "1.5rem",
                    transition: "all 0.1s ease",
                  }}
                />
                <button
                  onClick={() => {
                    setAsc(!isAsc);
                  }}
                  className="sortselectbtn"
                  style={{
                    width: "30px",
                    height: "30px",

                    position: "relative",
                  }}
                >
                  <SouthIcon
                    sx={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      fontSize: !isAsc ? "medium" : "larger",
                      transition: "all 0.1s ease",

                      padding: 0,
                      margin: 0,
                      color: !isAsc ? "#929292" : "#4A4949",
                    }}
                  />
                  <NorthIcon
                    sx={{
                      position: "absolute",
                      fontSize: isAsc ? "medium" : "larger",
                      transition: "all 0.1s ease",

                      top: 0,
                      right: 0,
                      padding: 0,
                      margin: 0,
                      color: isAsc ? "#929292" : "#4A4949",
                    }}
                  />
                </button>
              </div>
            </div>
            <div className="search">
              <input
                onChange={(e) =>
                  todos.setfilters({ ...todos.filters, search: e.target.value })
                }
                style={{ margin: 0 }}
                type="text"
                placeholder="search.."
              />
              <button>
                <img src={SearchIcon} width={24} height={24} />
              </button>
            </div>
          </div>

          <TodoList activeList={activeList} />
        </div>
      </div>
      <Modal
        isOpen={modal.showModal}
        onClose={() => {
          modal.setShowModal(false);
          modal.setModalType("");
        }}
      >
        {modal.modalType === "add-label" && <AddLabel />}
        {modal.modalType === "add-todo" && <AddTodo />}
        {modal.modalType === "edit-todo" && <EditTodo todo={todos.editTodo} />}
      </Modal>
    </>
  );
}

export default Dashboard;
