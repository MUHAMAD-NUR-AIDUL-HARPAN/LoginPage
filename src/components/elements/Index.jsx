import React from "react";
import Input from "./input";
import Label from "./Label";
// import Button from "../Button";

function FormInput(props) {
  const { htmlFor, label, id, name, placeholder } = props;
  return (
    <div className="mb-6 w-full">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} placeholder={placeholder} />
    </div>
  );
}

export default FormInput;
