
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { BASE_URL } from "../utils/constant";
import { setConnections } from "../utils/AllConnections";

const avatarColors = [
  "bg-[#806849]",
  "bg-[#8b7666]",
  "bg-[#64705c]",
  "bg-[#a89070]",
  "bg-[#665c50]",
];

const Connections = () => {
  const dispatch = useDispatch();

  // Key matches your Redux store
  const connections = useSelector((store) => store.Connections);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchConnections = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        BASE_URL + "/user/view/accepted",
        {
          withCredentials: true,
        }
      );

      const list = res.data?.data;

      dispatch(
        setConnections(Array.isArray(list) ? list : [])
      );

    } catch (err) {
      console.error("Connection Error:", err);
      setError("Unable to load your connections. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  const fullName = (person) =>
    `${person.firstName || ""} ${person.lastName || ""}`.trim();

  const filtered = connections.filter((person) =>
    fullName(person)
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-[#171717] via-[#262522] to-[#111111] text-[#f5f0e8] px-4 py-10 sm:px-8">

      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#e7ddd0]">
              My connections
            </h1>

            {!loading && !error && (
              <p className="text-[#b5a99a] mt-2">
                {connections.length}{" "}
                {connections.length === 1 ? "person" : "people"} in your network
              </p>
            )}
          </div>

          {connections.length > 0 && (
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name"
              aria-label="Search connections by name"
              className="w-full sm:w-72 bg-[#292524] text-[#f5f0e8] placeholder-[#a8a29e] border border-[#665039]/50 rounded-lg px-4 py-2 outline-none focus:border-[#a89070]"
            />
          )}

        </div>

        {/* Loading */}

        {loading && (
          <div
            className="flex justify-center py-20"
            role="status"
            aria-label="Loading"
          >
            <div className="w-12 h-12 border-4 border-[#a89070] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="bg-[#7f1d1d]/20 border border-[#b45353]/40 rounded-xl p-6 text-center">

            <p className="text-[#e5a09a]">{error}</p>

            <button
              onClick={fetchConnections}
              className="mt-4 bg-linear-to-r from-[#a89070] via-[#806849] to-[#665039] text-white hover:brightness-110 px-5 py-2 rounded-lg"
            >
              Try again
            </button>

          </div>
        )}

        {/* Empty */}

        {!loading && !error && connections.length === 0 && (
          <div className="bg-linear-to-br from-[#292524] via-[#38332e] to-[#211c18] border border-[#78664f]/40 rounded-2xl p-12 text-center">

            <h2 className="text-2xl font-bold text-[#e7ddd0]">
              No connections yet
            </h2>

            <p className="text-[#b5a99a] mt-3">
              Send requests from your feed to grow your network.
            </p>

            <Link
              to="/Body"
              className="inline-block mt-6 bg-linear-to-r from-[#a89070] via-[#806849] to-[#665039] text-white hover:brightness-110 px-5 py-2 rounded-lg"
            >
              Find people
            </Link>

          </div>
        )}

        {/* No search match */}

        {!loading && !error && connections.length > 0 && filtered.length === 0 && (
          <p className="text-[#b5a99a] text-center py-12">
            No one matches “{search}”.
          </p>
        )}

        {/* List */}

        {!loading && !error && filtered.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {filtered.map((person, index) => (

              <li
                key={person._id}
                className="flex items-center gap-4 bg-linear-to-br from-[#292524] via-[#302b26] to-[#211c18] border border-[#665039]/30 rounded-2xl p-4 hover:border-[#a89070]/70 transition-colors"
              >

                {person.photoUrl ? (
                  <img
                    src={person.photoUrl}
                    alt={fullName(person)}
                    className="w-16 h-16 shrink-0 rounded-full object-cover"
                  />
                ) : (

                  <div
                    className={`w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-xl font-bold uppercase text-white ${
                      avatarColors[index % avatarColors.length]
                    }`}
                  >
                    {person.firstName?.[0]}
                    {person.lastName?.[0]}
                  </div>

                )}

                <div className="min-w-0 flex-1">

                  <h2 className="text-lg font-semibold capitalize truncate text-[#e7ddd0]">
                    {fullName(person)}
                  </h2>

                  {(person.age || person.gender) && (
                    <p className="text-[#b5a99a] text-sm capitalize">
                      {[
                        person.age && `${person.age} years`,
                        person.gender
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}

                  {person.about && (
                    <p className="text-[#a8a29e] text-sm truncate">
                      {person.about}
                    </p>
                  )}

                </div>

                <span className="text-[#b5a890] text-sm shrink-0">
                  Connected
                </span>

              </li>

            ))}

          </ul>
        )}

      </div>
    </div>
  );
};

export default Connections;
