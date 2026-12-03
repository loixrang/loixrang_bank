import axios from "axios";
import { useState } from "react";

interface Balance {
  loadBalance: () => Promise<void>;
}

const Deposit = ({ loadBalance }: Balance) => {
  const [amount, setAmount] = useState<number>(0);
  const [message, setMessage] = useState("Enter amount you wish to deposit:");
  const verify = async () => {
    if (amount > 3000) {
      setMessage("Amount above 3,000");
      return;
    } else if (amount < 100) {
      setMessage("Amount is below 100");
      return;
    }
    await axios.post("/api/deposit", {
      amount: amount,
    });
    loadBalance();
    setAmount(0);
    setMessage(`Deposit of ${amount} successfull`);
  };

  const deposit = () => {
    verify();
  };
  const handleAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNaN(Number(e.target.value))) {
      e.target.style.transform = "scale(1.05)";
      e.target.style.outline = "2px solid red";
    } else {
      e.target.style.transform = "scale(1)";
      e.target.style.outline = "2px solid green";
      setAmount(Number(e.target.value));
    }
  };
  return (
    <section id="deposit">
      <h1 className="font-black text-3xl sm:text-6xl text-[#2f8f34] text-center">
        Deposit
      </h1>
      <label
        className="block py-3 font-semibold text-[#17213D] text-2xl"
        htmlFor="tr-amount-add"
      >
        {message}
      </label>
      <input
        type="text"
        className="w-50 rounded-lg block p-2 focus:border-none border-2 border-[#2f8f34]"
        id="deposit"
        placeholder="Minimum of $100"
        value={amount}
        onChange={handleAmount}
      />
      <button
        className="font-bold text-lg bg-[#2f8f34] my-3 px-4 py-2 rounded-2xl text-white cursor-pointer"
        id="add-btn"
        onClick={deposit}
      >
        Deposit Amount
      </button>
    </section>
  );
};

export default Deposit;
