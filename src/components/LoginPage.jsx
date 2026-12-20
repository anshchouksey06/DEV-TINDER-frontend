import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constant";

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [emailId, setEmailId] = useState("Doom@gmail.com");
  const [password, setPassword] = useState("Stark@1234567");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/user/login",
        { emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      navigate("/Body");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || "Login failed");
      console.log("STATUS:", err.response?.status);
      console.log("BACKEND MESSAGE:", err.response?.data);
    }
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-md bg-gray-800 border-2 border-black rounded-2xl p-8 text-white">
      <h1 className="text-3xl text-center mb-6">Login</h1>

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          className="p-3 rounded-xl border-2 border-black bg-gray-700"
          type="email"
          placeholder="Email"
          value={emailId}
          onChange={(e) => setEmailId(e.target.value)}
          required
        />
        <input
          className="p-3 rounded-xl border-2 border-black bg-gray-700"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="text-red-400 text-sm">{String(error)}</p>}

        <button
          type="submit"
          className="cursor-pointer p-3 rounded-xl border-2 border-black bg-rose-500 hover:bg-rose-600"
        >
          Sign in
        </button>
      </form>
    </div>
  );
};