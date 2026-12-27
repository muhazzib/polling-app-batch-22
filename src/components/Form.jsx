import React from "react";

const Form = () => {
  return (
    <div>
      <h2>Registration Form</h2>

      <form>
        <input type="text" placeholder="Enter Name" />
        <br /><br />

        <input type="email" placeholder="Enter Email" />
        <br /><br />

        <input type="password" placeholder="Enter Password" />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;