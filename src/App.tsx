import Dashboard, { type SessionData } from "./components/Dashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import Withdraw from "./components/functions/Withdraw";
import Transfer from "./components/functions/Transfer";
import Deposit from "./components/functions/Deposit";
import Recents from "./components/functions/History";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [balance, SetBalance] = useState<number>(0);
  const [loginStatus, setLoginStatus] = useState<boolean>(false);
  const [sessionData, setSessionData] = useState<SessionData>();
  const userSession = async () => {
    const session = await axios.get("/api/me");
    if (session.data.session === undefined) {
      setLoginStatus(false);
      return false;
    }
    setLoginStatus(true);
    setSessionData(session.data);
    return true;
  };
  const loadBalance = async () => {
    const balance = await axios.get("/api/me");
    SetBalance(balance.data.user.balance);
  };
  
  useEffect(() => {
    loadBalance();
    userSession();
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <LoginPage loadBalance={loadBalance} loginStatus={loginStatus} />
          }
        />
        <Route
          path="/"
          element={
            <Dashboard
              loginStatus={loginStatus}
              balance={balance}
              loadBalance={loadBalance}
              sessionData={sessionData}
            />
          }
        >
          <Route path="withdraw" element={<Withdraw getBalance={balance} loadBalance={loadBalance} />} />
          <Route path="transfer" element={<Transfer getBalance={balance} loadBalance={loadBalance} />} />
          <Route
            path="deposit"
            element={<Deposit loadBalance={loadBalance} />}
          />
          <Route path="history" element={<Recents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
