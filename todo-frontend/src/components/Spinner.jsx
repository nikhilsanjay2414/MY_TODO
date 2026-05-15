import React from 'react';

const Spinner = ({ size = "1rem", color = "#000" }) => (
  <span
    style={{
      width: size,
      height: size,
      border: `2px solid ${color}`,
      borderTop: `2px solid transparent`,
      borderRadius: "50%",
      display: "inline-block",
      animation: "spin 0.6s linear infinite",
      verticalAlign: "middle",
      marginLeft: "0.5rem",
    }}
  />
);

export default Spinner;