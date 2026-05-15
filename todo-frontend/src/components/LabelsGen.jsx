import React, { useState } from "react";
import { COLOR_PAIRS } from "../assets/colorpairs";
import { useApp } from "../context/AppContext";
import { toast } from "react-toastify";
import api from "../api/axiosForUser";

const Labels = ({ activeLabels, setActiveLabels, showAdd, showdelete }) => {
  const { modal, labels } = useApp();
  const [hovered, setHovered] = useState(false);

  const handleDeleteLabel = async (id) => {
    try {
      const res = await api.delete(`/api/labels/${id}`);
      labels.fetchLabels();
      toast.success(res.data?.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "something went wrong");
    }
  };

  return (
    <ul
      style={{
        flexWrap: "wrap",
        zIndex: 10,
        width: "110%",
        alignItems: "center",
      }}
      className="labels"
    >
     
      {labels.labels.map((label) => (
        <li
          className={`label-pill ${showdelete ? "allow-delete" : "no-delete"}`}
          key={label._id}
          style={{
            background: label.color,
            border: `2px solid ${COLOR_PAIRS[label.color]}`,
            height: "fit-content",
            padding: activeLabels.includes(label._id) ? "6px" : "4px",
            opacity: activeLabels.includes(label._id) ? "1" : "0.7",
            gap: "5px",
          }}
        >
          <span
            onClick={() => {
              if (activeLabels.includes(label._id))
                setActiveLabels(activeLabels.filter((id) => id !== label._id));
              else setActiveLabels([...activeLabels, label._id]);
            }}
          >
            {label.value}
          </span>

          <span
            onClick={() => {
              handleDeleteLabel(label._id);
                setActiveLabels(activeLabels.filter((id) => id !== label._id));

            }}
            className={`removeLabel `}
          >
            {"x"}
          </span>
        </li>
      ))}
      {showAdd && (
        <div
          onClick={() => {
            modal.setShowModal(!modal.showModal);
            modal.setModalType("add-label");
          }}
          className="add-label-pill"
        >
          + Add label
        </div>
      )}
    </ul>
  );
};

export default Labels;
