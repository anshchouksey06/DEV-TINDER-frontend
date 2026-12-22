
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

import { BASE_URL } from "../utils/constant";
import { addConnection } from "../utils/AllConnections";

const Connections = () => {
  const dispatch = useDispatch();

  // Get accepted connections from Redux
  const connections = useSelector(
    (store) => store.AllConnections
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch connections
  const appConnections = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        BASE_URL + "/user/view/accepted",
        { withCredentials: true }
      );

      dispatch(addConnection(res?.data?.data || []));

    } catch (err) {
      console.error("Connection Error:", err);
      setError("Unable to load connections.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    appConnections();
  }, []);

  // Generate initials
  const getInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  const gradients = [
    "from-purple-500 to-indigo-600",
    "from-pink-500 to-rose-600",
    "from-blue-500 to-cyan-600",
    "from-orange-500 to-red-600",
    "from-emerald-500 to-teal-600",
    "from-violet-500 to-purple-600",
  ];

  return (
    <div className="min-h-screen bg-[#0b1120] text-white px-4 py-10 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">

          <p className="text-purple-400 font-semibold text-sm uppercase tracking-widest">
            Your Network
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-2">
            My Connections
          </h1>

          <p className="text-gray-400 mt-2">
            Explore and manage people in your network.
          </p>

          <div className="mt-6 inline-flex items-center gap-4 bg-[#151e30] border border-gray-800 rounded-xl p-5">

            <div className="text-3xl">👥</div>

            <div>
              <p className="text-gray-400 text-sm">
                Total Connections
              </p>

              <h2 className="text-2xl font-bold">
                {connections?.length || 0}
              </h2>
            </div>

          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
            <p className="text-red-400">{error}</p>

            <button
              onClick={appConnections}
              className="mt-4 bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Connection Cards */}
        {!loading && !error && connections?.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {connections.map((person, index) => (

              <div
                key={person._id}
                className="bg-[#151e30] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/60 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/20 transition-all duration-300"
              >

                {/* Gradient Top */}
                <div className={`h-2 bg-gradient-to-r ${gradients[index % gradients.length]}`}></div>

                <div className="p-6">

                  {/* Profile */}
                  <div className="flex items-center gap-4">

                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center text-2xl font-bold`}>
                      {getInitials(person.firstName, person.lastName)}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold capitalize">
                        {person.firstName} {person.lastName}
                      </h2>

                      <p className="text-gray-400 text-sm mt-1">
                        Connection #{index + 1}
                      </p>
                    </div>

                  </div>

                  <div className="border-t border-gray-800 my-6"></div>

                  {/* User Information */}
                  <div className="space-y-4">

                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">First Name</span>
                      <span className="font-medium capitalize">{person.firstName}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Last Name</span>
                      <span className="font-medium capitalize">{person.lastName}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Age</span>
                      <span className="font-medium">{person.age} years</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Status</span>

                      <span className="text-green-400 text-sm">
                        ● Connected
                      </span>
                    </div>

                  </div>

                  {/* User ID */}
                  <div className="mt-6 bg-[#0b1120] border border-gray-800 rounded-xl p-3">

                    <p className="text-gray-500 text-xs mb-2">
                      USER ID
                    </p>

                    <p className="text-gray-300 text-xs font-mono break-all">
                      {person._id}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* Empty State */}
        {!loading && !error && connections?.length === 0 && (

          <div className="bg-[#151e30] border border-gray-800 rounded-2xl p-12 text-center">

            <div className="text-6xl mb-5">👥</div>

            <h2 className="text-2xl font-bold">
              No Connections Found
            </h2>

            <p className="text-gray-400 mt-3">
              Start connecting with people to grow your network!
            </p>

          </div>

        )}

      </div>
    </div>
  );
};

export default Connections;
