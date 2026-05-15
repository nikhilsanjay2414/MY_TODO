import React from "react";
import api from "../../api/axiosForUser";
import { useApp } from "../../context/AppContext";
import { useState } from "react";
import { toast } from "react-toastify";

const AddLabel = () => {
  const { colors,modal,labels } = useApp();
  const [selectedColor, setSelectedColor] = useState("");
  const [name, setname] = useState("");

  const inputStyle = {
    fontSize: "medium",
    padding: "5px",
    margin: "0",
    border: "1px solid #000",
    borderRadius: "5px",
  };

  const handleAddLabelSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/labels/", {
        value: name,
        color: selectedColor,
      });
      toast.success(res.data?.message);
      await labels.fetchLabels()
      modal.setModalType(false)
      modal.setShowModal(false)
    } catch (err) {
      // console.log(err);
      toast.error(err.response?.data?.message || "something went wrong");
    }
  };

  return (
    <>
      <form
        onSubmit={handleAddLabelSubmit}
        style={{
          gap: "15px",
          margin: "20px",
          display: "flex",
          justifyContent: "start",
        }}
        className="flex-vert"
      >
        <label htmlFor="name">Name:</label>
        <input
          style={inputStyle}
          value={name}
          onChange={(e) => setname(e.target.value)}
          placeholder="name here"
          type="text"
          id="name"
          name="name"
        />
        <label htmlFor="color-picker">Color:</label>
        <div id="color-picker" className="color-picker ">
          {colors.colors.map((color) => (
            <button
              key={color}
              type='button'
              style={{
                backgroundColor: color,
                border: selectedColor === color ? "1px solid #222" : "none",
                transform: selectedColor === color ? "scale(1.2)" : "scale(1)",
              }}
              className="color-button"
              onClick={() => setSelectedColor(color)}
            />
          ))}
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
          Add Label
        </button>
      </form>
    </>
  );
};

export default AddLabel;
