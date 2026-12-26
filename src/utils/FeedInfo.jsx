import React from "react";

const DEFAULT_PHOTO = "https://geographyandyou.com/images/user-profile.png";

const capitalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1);

const FeedInfo = ({ user, isTop, onAction  ,onActionAccepted}) => {
  const { firstName, lastName, age, gender, photoUrl, skills, about } = user;

  return (
    <div className="feed-card bg-gray-900 border border-gray-700 rounded-3xl shadow-2xl overflow-hidden">
      {/* Photo with name */}
      <div className="relative">
        <img
          className="feed-photo w-full object-cover"
          src={photoUrl || DEFAULT_PHOTO}
          alt={firstName}
        />
        <div className="absolute inset-x-0 bottom-0 p-4 bg-linear-to-t from-black/90 to-transparent">
          <h2 className="text-2xl font-bold text-white">
            {capitalize(firstName)} {capitalize(lastName)}
            {age && <span className="font-normal text-xl">, {age}</span>}
          </h2>
          {gender && <p className="text-sm text-gray-300 capitalize">{gender}</p>}
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5 flex flex-col gap-3">
        {about && <p className="text-gray-300 text-sm">{about}</p>}

        {skills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-xs text-rose-300 bg-rose-500/20 border border-rose-500/40 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Buttons show only on the front card */}
        {isTop && (
          <div className="flex justify-center gap-6 pt-2">
            <button
              onClick={onAction}
              className="w-14 h-14 rounded-full bg-gray-800 border border-gray-600 text-2xl text-white hover:bg-gray-700 cursor-pointer"
            >
              ✕
            </button>
            <button
              onClick={onActionAccepted}
              className="w-14 h-14 rounded-full bg-rose-500 text-2xl text-white hover:bg-rose-600 cursor-pointer"
            >
              ♥
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedInfo;