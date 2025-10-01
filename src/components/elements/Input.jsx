import React from "react";

function Input(props) {
  const { type, id, name, placeholder } = props;

  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      className="block w-full p-2"
    />
  );
}

export default Input;
