import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { allrequest, removerequest } from "../utils/requestslice";

const ConnectionsRequest = () => {

  const dispatch = useDispatch();
  const connection = useSelector((store) => store.request || []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviewing, setReviewing] = useState(null);

  // Fetch all incoming connection requests
  const allRequestToUser = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        BASE_URL + "/user/view/request",
        { withCredentials: true }
      );

      const requests = res?.data?.seeConnectioRequest || [];
      dispatch(allrequest(requests));

    } catch (err) {
      setError("Unable to load connection requests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Accept or reject connection request
  const reviewConnectionRequest = async (status, senderid, requestId) => {
    if (reviewing) return;
    setReviewing(requestId);
    setError("");
    try {
      await axios.post(
        `${BASE_URL}/user/review/${status}/${senderid}`,
        {},
        { withCredentials: true }
      );

      dispatch(removerequest(requestId));

    } catch (err) {
      setError("Unable to review this request. Please try again.");
    } finally {
      setReviewing(null);
    }
  };

  useEffect(() => {
    allRequestToUser();
  }, []);

  // Loading screen
  if (loading) {
    return (
      <div className="bg-[#071b13] flex justify-center items-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#ff1493] border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="text-emerald-100/60 mt-4 text-lg">
            Loading connection requests...
          </p>
        </div>
      </div>
    );
  }

  if (error && connection.length === 0) {
    return <div className="bg-[#071b13] text-white p-6">
      <p role="alert">{error}</p>
      <button onClick={allRequestToUser}>Try again</button>
    </div>;
  }

  return (

    <div className="bg-[#071b13] text-white px-5 py-10">

      {error && <p role="alert" className="text-red-300">{error}</p>}

      {/* Heading Section */}

      <div className="max-w-6xl mx-auto mb-10 text-center">

        <span className="text-[#ff69b4] uppercase tracking-[3px] text-sm font-semibold">
          Your Network
        </span>

        <h1 className="text-3xl md:text-5xl font-bold mt-3">
          Connection{" "}
          <span className="text-[#ff1493]">
            Requests
          </span>
        </h1>

        <p className="text-emerald-100/50 mt-3">
          People who are interested in connecting with you.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-5 py-2 rounded-full">

          <span className="w-2 h-2 bg-[#ff1493] rounded-full animate-pulse"></span>

          <span className="text-emerald-300 text-sm font-medium">
            {connection.length} Pending Requests
          </span>

        </div>

      </div>

      {/* Connection Cards */}

      {connection.length === 0 ? (

        <div className="max-w-md mx-auto text-center bg-[#102c20] border border-emerald-800/50 rounded-3xl p-10">

          <div className="text-6xl mb-5">
            💌
          </div>

          <h2 className="text-2xl font-bold text-white">
            No Requests Yet
          </h2>

          <p className="text-emerald-100/50 mt-3">
            When someone wants to connect with you, their request will appear here.
          </p>

        </div>

      ) : (

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

          {connection.map((data) => {

            const user = data?.fromuserid || {};

            const {
              firstName,
              lastName,
              age,
              gender,
              about,
              photoUrl,
              skills = [],
            } = user;

            return (

              <div
                key={data._id}
                className="group relative bg-linear-to-r from-[#100339] via-[#250c03] to-[#0f0f00] rounded-3xl overflow-hidden hover:border-[#ff1493]/60 hover:-translate-y-2 transition-all duration-300 shadow-xl"
              >

                

                <div className="h-28 ] opacity-90"></div>

                {/* Profile Image */}

                <div className="flex justify-center -mt-16">

                  <img
                    src={photoUrl || "https://placehold.co/120x120/102c20/ffffff?text=User"}
                    alt={firstName || "User"}
                    className="w-28 h-28 rounded-full border-4 border-[#102c20] object-cover shadow-xl"
                  />

                </div>

                {/* User Details */}

                <div className="px-6 pb-7 pt-4 text-center">

                  <h2 className="text-2xl font-bold text-white group-hover:text-[#ff69b4] transition-colors">
                    {firstName} {lastName}
                  </h2>

                  <p className="text-emerald-100/50 text-sm mt-2">
                    {age ? `${age} years old` : "Age not specified"}
                    {gender ? ` • ${gender}` : ""}
                  </p>

                  {/* About */}

                  <div className="mt-5 text-left">

                    <h3 className="text-[#ff69b4] text-sm font-semibold uppercase tracking-wider mb-2">
                      About
                    </h3>

                    <p className="text-emerald-50/80 text-sm leading-6 line-clamp-3">
                      {about || "No information available."}
                    </p>

                  </div>

                  {/* Skills */}

                  <div className="mt-5 text-left">

                    <h3 className="text-[#ff69b4] text-sm font-semibold uppercase tracking-wider mb-3">
                      Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {skills.length > 0 ? (

                        skills.map((skill, index) => (

                          <span
                            key={index}
                            className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-medium hover:bg-[#ff1493]/10 hover:text-pink-300 hover:border-pink-500/30 transition-all"
                          >
                            {skill}
                          </span>

                        ))

                      ) : (

                        <span className="text-emerald-100/40 text-sm">
                          No skills added
                        </span>

                      )}

                    </div>

                  </div>

                  {/* Action Buttons */}

                  <div className="flex gap-3 mt-7">

                    <button
                      disabled={reviewing !== null}
                      onClick={() =>
                        reviewConnectionRequest(
                          "accepted",
                          data.fromuserid._id,
                          data._id
                        )
                      }
                      className="flex-1 bg-[#ff1493] hover:bg-[#e6007e] text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-pink-900/20 active:scale-95"
                    >
                      ✓ Accept
                    </button>

                    <button
                      disabled={reviewing !== null}
                      onClick={() =>
                        reviewConnectionRequest(
                          "rejected",
                          data.fromuserid._id,
                          data._id
                        )
                      }
                      className="flex-1 bg-[#183d2b] hover:bg-red-500/10 text-emerald-100/80 hover:text-red-400 border border-emerald-800 hover:border-red-500/40 font-semibold py-3 rounded-xl transition-all duration-300 active:scale-95"
                    >
                      ✕ Reject
                    </button>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      )}

    </div>

  );
};

export default ConnectionsRequest;