import React from 'react'
import { useSelector } from 'react-redux'

const Profile = () => {
  const user = useSelector((store) => store.user)

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#171717] text-[#c4b5a5]/70">
        Loading your profile…
      </div>
    )
  }

  const { firstName, lastName, age, gender, skills = [], photoUrl } = user

  return (
    <section className="
      bg-linear-to-br
      from-[#171717]
      via-[#262522]
      to-[#111111]
      px-5 py-10 text-[#f5f0e8]">

      <div className="mx-auto mb-8 max-w-4xl text-center">
        <h1 className="text-3xl font-bold md:text-5xl">
          Your <span className="text-[#b89b76]">Profile</span>
        </h1>
        <p className="mt-3 text-[#c4b5a5]/70">This is how other developers see you.</p>
      </div>

      <article className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-[#78664f]/40 bg-linear-to-br from-[#d6d3d1] via-[#c4bdb5] to-[#a8a29e] shadow-xl md:grid-cols-[2fr_3fr]">

        <div className="profile-photo relative bg-[#57534e]">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={`${firstName} ${lastName ?? ''}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-[#292524]">
              {firstName?.[0]}
              {lastName?.[0]}
            </div>
          )}
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          <h2 className="wrap-break-word text-3xl sm:text-4xl font-bold capitalize text-[#1c1917]">
            {firstName} {lastName}
          </h2>

          {(age || gender) && (
            <p className="mt-2 capitalize text-[#292524]/80">
              {[age && `${age} years old`, gender].filter(Boolean).join(', ')}
            </p>
          )}

          <h3 className="mt-8 font-semibold text-[#493c2d]">About</h3>
          <p className="mt-2 leading-7 text-[#292524]">
            {user.about || 'No information available.'}
          </p>

          <h3 className="mt-8 font-semibold text-[#493c2d]">Skills</h3>
          {skills.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#665039]/40 bg-[#292524]/15 px-4 py-1.5 text-sm text-[#292524]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[#292524]/70">No skills added yet.</p>
          )}
        </div>
      </article>
    </section>
  )
}

export default Profile