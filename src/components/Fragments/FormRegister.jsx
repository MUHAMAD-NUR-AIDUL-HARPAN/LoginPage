import React from "react";
import FormInput from "../elements/Index";
import Button from "../Button";

function FormRegister(props) {
  const { title } = props;
  return (
    <div>
      <h1 className="text-blue-600 font-bold text-xl">{title}</h1>
      <p className=" mb-6 text-slate-700">Welcome, click here your details </p>

      <div className="w-full">
        <form action="">
          <FormInput
            label="FullName"
            id="text"
            name="text"
            placeholder="Full Name"
            className="w-full p-1"
          />
          <FormInput
            label="Email"
            id="email"
            name="email"
            placeholder="example@gamil.com"
            className="w-full p-1"
          />
          <FormInput
            label="Password"
            id="password"
            name="pasword"
            placeholder="******"
            className="w-full p-1"
          />
          <FormInput
            label="Confirm Password"
            id="ConfirmPassword"
            name="ConfirmPassword"
            placeholder="*******"
            className="w-full p-1"
          />

          <Button variant="bg-blue-600">Register</Button>
        </form>
      </div>
    </div>
  );
}

export default FormRegister;
