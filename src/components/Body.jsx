import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constant";
import { addfeed, removeFeed, removeUserFromFeed } from "../utils/feedSlice";
import FeedInfo from "../utils/FeedInfo";

export const Body = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const callFeedApi = async () => {
    setError("");
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addfeed(res?.data?.data));
    } catch {
      setError("Unable to load the feed. Please try again.");
    }
  };

  useEffect(() => {
    dispatch(removeFeed());
    callFeedApi();
  }, []);

  // called when ✕ is clicked
  const handleAction = async (userId) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await axios.post(`${BASE_URL}/user/send/ignored/${userId}`, {}, { withCredentials: true });
      dispatch(removeUserFromFeed(userId));
    } catch {
      setError("Unable to ignore this profile. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  // called when ♥ is clicked
  const handleAcceptedAction = async (userId) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await axios.post(
        `${BASE_URL}/user/send/interested/${userId}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(userId));
    } catch {
      setError("Unable to send this request. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (error && !feed) return <div className="text-white p-6"><p role="alert">{error}</p><button onClick={callFeedApi}>Try again</button></div>;
  if (!feed) return <p className="text-white p-6">Loading...</p>;
  if (feed.length === 0)
    return <p className="text-white p-6">No more users to show.</p>;

  // only show the first 3 cards in the stack
  const stack = feed.slice(0, 3);

  return (
    <div className="feed-page flex flex-col items-center">
      {error && <p role="alert" className="text-red-300">{error}</p>}
      <div className="feed-stack relative w-full max-w-sm sm:max-w-md">
        {stack.map((user, index) => (
          <div
            key={user._id}
            className={`${index === 0 ? "relative" : "absolute top-0 left-0 pointer-events-none"} w-full transition-all duration-300`}
            style={{
              zIndex: 10 - index, // first card is in front
              transform: `translateY(${index * 14}px) scale(${1 - index * 0.05})`,
              opacity: 1 - index * 0.25,
            }}
          >
            <FeedInfo
              user={user}
              isTop={index === 0}
              onAction={() => handleAction(user._id)}
              onActionAccepted={() => handleAcceptedAction(user._id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};