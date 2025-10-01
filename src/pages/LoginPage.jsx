import React from "react";
import FormRegister from "../components/Fragments/FormRegister";
import FormLogin from "../components/Fragments/FormLogin";

function LoginPage() {
  return (
    <div className="bg-slate-400 min-h-screen flex justify-center items-center">
      <div className="max-w-xs w-full">
        {/* <FormLogin title="Login" /> */}
        <FormRegister title="Register" />
      </div>
    </div>
  );
}

export default LoginPage;
