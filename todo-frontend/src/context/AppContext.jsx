// src/context/AppContext.js
import { createContext, useContext, useState } from "react";
import api from "../api/axiosForUser";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Auth
  const [user, setUser] = useState(null);

  // Modal
  const [modalType, setModalType] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  //lists
  const [lists, setLists] = useState([]);

  //labels
  const [labels, setlabels] = useState([]);

  //colors
  const [colors, setColors] = useState([]);

  //todos
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState();
  const [filters, setfilters] = useState({});
  const [sort,setSort]=useState({})
  const [isFetching, setIsFetching] = useState(false);

  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await api.get("/api/auth/user");

      setUser(res.data);
    } catch (err) {
      if (err.response?.data?.message === "Invalid or expired token") {
        localStorage.removeItem("token");
        console.log("hello");
        navigate("/login");
      }

      toast.error(err.response?.data?.message || "something went wrong");
    }
  };
  const fetchLists = async () => {
    try {
      const res = await api.get("/api/lists/");

      setLists(res.data.lists);
    } catch (err) {
      // console.log(err);
      toast.error(err.response?.data?.message || "something went wrong");
    }
  };
  const fetchLabels = async () => {
    try {
      const res = await api.get("/api/labels/");
      setlabels(res.data.labels);
    } catch (err) {
      // console.log(err);
      toast.error(err.response?.data?.message || "something went wrong");
    }
  };
  const fetchColors = async () => {
    try {
      const res = await api.get("/api/labels/colors");

      setColors(res.data.COLORS);
    } catch (err) {
      const fallbackMsg = err.response?.data || "Something went wrong";
      toast.error(fallbackMsg);
    }
  };
  const fetchTodos = async (params = {...filters,...sort}) => {
    try {

      const res = await api.get("/api/todos/", {
        params:params
      });
      console.log(res.data);
      setTodos(res.data.Todos);
    } catch (err) {
      const fallbackMsg = err.response?.data || "Something went wrong";
      toast.error(fallbackMsg);
    }
  };
  function formatIsoToReadableDate(isoString) {
    const date = new Date(isoString);

    // Format time in 12-hour with AM/PM
    const time = date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    // Get day with ordinal suffix
    const day = date.getDate();
    const ordinal = getOrdinal(day);

    const month = date.toLocaleString("default", { month: "long" }); // "July"
    const year = date.getFullYear();

    return `${time}, ${ordinal} ${month} ${year}`;
  }

  // Helper to get ordinal suffix
  function getOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  const updateFilters = (newFilters) => {

    const updated = { ...filters, ...newFilters };
    setfilters(updated);
    fetchTodos(updated); // ✅ use the freshly merged filters
  };
  const updateSort =(sort)=>{
    fetchTodos({...filters,...sort})
  }

  return (
    <AppContext.Provider
      value={{
        auth: { user, setUser, fetchUser },
        modal: {
          showModal,
          setShowModal,
          modalType,
          setModalType,
          modalData,
          setModalData,
        },
        colors: { colors, setColors, fetchColors },
        lists: { lists, setLists, fetchLists },
        labels: { labels, setlabels, fetchLabels },
        todos: {
          todos,
          setTodos,
          fetchTodos,
          editTodo,
          setEditTodo,
          isFetching,
          filters,
          sort,
          setSort,
          setfilters: updateFilters,
          setSorts:updateSort
        },
        utils: { formatIsoToReadableDate },
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
