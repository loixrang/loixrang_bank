import axios from "axios";
import { useEffect, useState } from "react";

interface Transaction {
  description: string;
}

const Recents = () => {
  const [transactions, setTransaction] = useState<Transaction[]>([]);
  
    const savedTransactions = async () => {
      try {
        const userHistory = await axios.get("/api/history");
        setTransaction(userHistory.data);
      } catch (error) {
        console.error("Failed to fetch transaction history:", error);
      }
    };

    useEffect(() => {
        savedTransactions();
      }, []);

  return (
    <section id="history" className="p-5">
      <h1 className="font-black text-2xl sm:text-6xl w-full text-[#17213D] text-center">
        Transactions
      </h1>

      <ul id="list">
        {transactions.map((transaction, index) => (
          <li key={index}>{transaction.description}</li>
        ))}
      </ul>

      {transactions.length < 1 && (
        <p className="font-semibold text-center text-lg">
          You have no recent activity
        </p>
      )}
    </section>
  );
};

export default Recents;
