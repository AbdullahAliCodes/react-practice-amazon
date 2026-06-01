import React, { useState, useEffect, useReducer } from "react";
import { Link } from "react-router-dom";
import AmazonLogo from "../assets/amazon-logo-large.png";

import "./Login.css";

const reducer = (state, action) => {
  if (action.type === "EMAIL_INPUT") {
    return { ...state, emailValue: action.payload };
  }
  if (action.type === "PASS_INPUT") {
    return { ...state, passwordValue: action.payload };
  }
  return { emailValue: "", passwordValue: "" };
};

const Login = () => {
  const [formIsValid, setIsFormIsValid] = useState(false);

  const [state, dispatch] = useReducer(reducer, {
    emailValue: "",
    passwordValue: "",
  });

  const { emailValue: email, passwordValue: password } = state;

  useEffect(() => {
    const identifier = setTimeout(() => {
      console.log("CHECKING FORM VALIDITY");
      setIsFormIsValid(email.includes("@") && password.trim().length > 6);
    }, 500);

    return () => {
      console.log("CLEANUP HERE");
      clearTimeout(identifier);
    };
  }, [email, password]);

  const emailChangeHandler = (e) => {
    dispatch({ type: "EMAIL_INPUT", payload: e.target.value });
  };

  const passwordChangeHandler = (e) => {
    dispatch({ type: "PASS_INPUT", payload: e.target.value });
  };

  const signIn = (e) => {
    e.preventDefault();
    console.log("Entered Email: ", email);
    console.log("Entered Password: ", password);
    // using refs with input to interact with the dom is called uncontrolled component
    // why uncontrolled? becuase the input field is handled in the dom itself and the state is not managed by react
    // using value={} and onChange={} with managing the state - would be a controlled components
  };

  return (
    <div className="login">
      <Link to="/home">
        <img src={AmazonLogo} alt="Amazon Logo" className="login-logo" />
      </Link>

      <div className="login-container">
        <h1>Sign in</h1>
        <form>
          <h5>Email</h5>
          <input type="email" value={email} onChange={emailChangeHandler} />
          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={passwordChangeHandler}
          />
          <button type="submit" className="login-signInButton" onClick={signIn}>
            Sign in
          </button>
        </form>
        <p>
          By signing in, you agree to the AMAZON FAKE CLONE Conditions of Use &
          Sale. Please see our totally legit Privacy Notice, our Chocolate Chip
          Cookies and our UnInteresting-Based Ads Notice.
        </p>
        <button className="login-registerButton">
          Create your Amazon account
        </button>
      </div>
    </div>
  );
};

export default Login;

// Here is how we would access the Portal Modal
// import ReactDom from "react-dom";
// const [isOpen, setIsOpen] = useState(false);
// <button onClick={() => setIsOpen(true)}>Open Modal</button>
// {isOpen &&
//   ReactDom.createPortal(
//     <Modal setIsOpen={setIsOpen} />,
//     document.getElementById("modal-root-div"),
//   )}
