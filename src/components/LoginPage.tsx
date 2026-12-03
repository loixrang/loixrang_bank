import { useEffect, useState } from "react";
import errorMessage from "./errorMessage";
import { useNavigate } from "react-router-dom";
import bankLogo from "../../src/assets/images/logo-mark-blue.svg";
import bannerLogo from "../../src/assets/images/hero-bank-illustration.svg";
import iconLogo from "../../src/assets/images/icon-login-white.svg";
import axios from "axios";

interface LoginInfo {
  loadBalance: () => Promise<void>;
  loginStatus: boolean;
}

const LoginPage = ({ loadBalance, loginStatus }: LoginInfo) => {
  const getInput = (q: string) =>
    document.getElementById(q) as HTMLInputElement;
  const [username, setUsername] = useState<string>("");
  const [Pin, setPin] = useState<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (loginStatus) {
      void navigate("/");
    }
  }, [loginStatus, navigate]);
  const handleUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d+$/.test(value)) {
      e.target.style.transform = "scale(1.05)";
      e.target.style.outline = "2px solid red";
      e.target.style.border = "none";
    } else if (/^[A-Za-z]*$/.test(value)) {
      e.target.style.transform = "scale(1)";
      e.target.style.outline = "2px solid blue";
      e.target.style.border = "none";
      setUsername(value);
    }
  };
  const handlePin = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNaN(Number(e.target.value))) {
      e.target.style.transform = "scale(1.05)";
      e.target.style.outline = "2px solid red";
      e.target.style.border = "none";
    } else {
      e.target.style.transform = "scale(1)";
      e.target.style.outline = "2px solid blue";
      e.target.style.border = "none";
      setPin(Number(e.target.value));
    }
  };
  async function login() {
    if (Pin === 0 && username === "") {
      errorMessage(getInput("username"), getInput("Pin"), "red", "red");
      getInput("username").focus();
      return;
    } else if (username === "") {
      errorMessage(getInput("username"), getInput("Pin"), "red", "blue");
      getInput("username").focus();
      getInput("username").value = "";
      getInput("username").placeholder = "Enter a valid username";
    } else if (Pin === 0 || Pin >= 10000) {
      errorMessage(getInput("Pin"), getInput("username"), "red", "blue");
      getInput("Pin").focus();
      getInput("Pin").value = "";
      getInput("Pin").placeholder = "1 to 10,000";
    } else if (Pin <= 10000) {
      await axios.post("/api/auth", {
        name: username,
        pin: Pin,
      });
      loadBalance();
    }
  }

  return (
    <section className="login-sec">
      <div className="login-div1">
        <div className="login-div2">
          <h1 className="login-div-h1">
            <img className="h-10 mr-2" src={bankLogo} alt="" />
            <mark className="lg:mr-2 mr-1 text-[#5B35D5] bg-transparent">
              Loixrang
            </mark>
            Bank
          </h1>
          <h2 className="font-bold text-black text-xl lg:text-2xl lg:mt-2">
            Welcome Back!
          </h2>
          <p>Log in to access your account</p>
          <label className="font-bold text-black" htmlFor="username">
            Username
          </label>
          <input
            className="login-div-input"
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={handleUsername}
          />
          <label className="font-bold text-black" htmlFor="Pin-value">
            Pin
          </label>
          <input
            className="login-div-input"
            type="text"
            id="Pin"
            placeholder="Between 0 - 10,000"
            value={Pin}
            onChange={handlePin}
          />
          <button id="login-btn" onClick={login} className="login-div-button">
            <img className="h-5" src={iconLogo} alt="" />
            Log in
          </button>
        </div>
        <div className="login-div3">
          <img className="w-1/1.1" src={bannerLogo} alt="" />
          <h2 className="font-bold text-white">Your money, secure with us</h2>
          <p className="font-light text-xs text-white">
            Experience fast, secure and reliable banking at your fingertips
          </p>
        </div>
      </div>
      <p className="hidden lg:block">
        &copy; 2026 Loixrang Bank. All rights reserved
      </p>
    </section>
  );
};

export default LoginPage;
