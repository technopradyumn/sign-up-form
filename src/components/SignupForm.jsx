import { useState } from "react";
import FormField from "./FormField";
import {
  isEmailValid,
  isPasswordValid,
  EMAIL_MESSAGE,
  PASSWORD_MESSAGE,
} from "../utils/validators";

const INITIAL = { email: "", password: "" };

export default function SignupForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({
    email: EMAIL_MESSAGE,
    password: PASSWORD_MESSAGE,
  });

  const allGood = !errors.email && !errors.password;

  // onChange handlers: validate on every keystroke
  const handleEmailChange = (e) => {
    const email = e.target.value;
    setValues((v) => ({ ...v, email }));
    setErrors((er) => ({ ...er, email: isEmailValid(email) ? "" : EMAIL_MESSAGE }));
  };

  const handlePasswordChange = (e) => {
    const password = e.target.value;
    setValues((v) => ({ ...v, password }));
    setErrors((er) => ({
      ...er,
      password: isPasswordValid(password) ? "" : PASSWORD_MESSAGE,
    }));
  };

  const resetForm = () => {
    setValues(INITIAL);
    setErrors({ email: EMAIL_MESSAGE, password: PASSWORD_MESSAGE });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (window.confirm("Are you sure you want to sign up?")) {
      alert("Successful signup!");
    } else {
      // "redirect to the same page" + clear all inputs
      resetForm();
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="email"
        label="Email"
        placeholder="Example@email.com"
        value={values.email}
        onChange={handleEmailChange}
        error={errors.email}
      />

      <FormField
        id="password"
        label="Password"
        type="password"
        placeholder="Your Password"
        value={values.password}
        onChange={handlePasswordChange}
        error={errors.password}
      />

      {allGood && <p className="success">All good to go!</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
