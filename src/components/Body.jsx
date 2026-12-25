import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constant";
import { addfeed, removeFeed, removeUserFromFeed } from "../utils/feedSlice";
import FeedInfo from "../utils/FeedInfo";

export const Body = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const callFeedApi = async () => {
    console.log("called api for feed")
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addfeed(res?.data?.data));
    } catch (err) {
      console.log("Feed error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    dispatch(removeFeed());
    callFeedApi();
  }, []);

  // called when ✕ is clicked
  const handleAction = (userId) => {
    dispatch(removeUserFromFeed(userId));
  };

  // called when ♥ is clicked
  const handleAcceptedAction = async (userId) => {
    try {
      await axios.post(
        `${BASE_URL}/user/send/interested/${userId}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      console.log("Send request error:", err.response?.data || err.message);
    }
  };

  if (!feed) return <p className="text-white p-6">Loading...</p>;
  if (feed.length === 0)
    return <p className="text-white p-6">No more users to show.</p>;

  // only show the first 3 cards in the stack
  const stack = feed.slice(0, 3);

  return (
    <div className="flex justify-center pt-6">
      <div className="relative w-80 sm:w-96 h-144">
        {stack.map((user, index) => (
          <div
            key={user._id}
            className="absolute top-0 left-0 w-full transition-all duration-300"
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