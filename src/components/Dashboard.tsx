import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Banner from "./Banner";
import Header from "./Header";
import { useEffect } from "react";
import { type ActivePage, pageLabels } from "../data/types";
import Activity from "./Activity";

export interface SessionData {
  user: {
    name: string;
    id: string;
    balance: number;
    pin: number;
    bank: string;
    createdAt: Date;
  };
  session: {
    id: string;
    createdAt: Date;
    userId: string;
    expiresAt: Date;
  };
}

interface Balance {
  balance: number;
  loadBalance: () => Promise<void>;
  loginStatus: boolean;
  sessionData: SessionData | undefined;
}

const Dashboard = ({
  balance,
  loadBalance,
  loginStatus,
  sessionData,
}: Balance) => {
  const location = useLocation();
  const segment = location.pathname.replace(/^\/\/?/, "");
  const activePage = (segment || "Home") as ActivePage;
  const username = sessionData === undefined ? "empty" : sessionData.user.name;
  const navigate = useNavigate();
  useEffect(() => {
    if (loginStatus == false) {
      void navigate("/login");
      return;
    }
    document.title = `Loixrang Bank ${pageLabels[activePage] === "Home" ? "" : `${`- ${pageLabels[activePage]}`}`}`;
  }, [activePage, loginStatus, navigate]);
  return (
    <section id="home" className="">
      <Header activePage={activePage} />
      <main>
        <Banner name={username} balance={balance} />
        <div className="activity">
          {activePage === "Home" ? (
            <Activity />
          ) : (
            <Outlet context={[balance, loadBalance]} />
          )}
        </div>
      </main>
    </section>
  );
};

export default Dashboard;
