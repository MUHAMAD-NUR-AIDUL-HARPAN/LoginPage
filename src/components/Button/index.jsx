import React from "react";

function Button(props) {
  const { children, variant } = props;
  return (
    <button className={`h-10 px-6 rounded-md ${variant} w-full text-white`}>
      {children}
    </button>
  );
}

export default Button;
