import React from 'react'
import { useSelector } from 'react-redux'

const Profile = () => {
  const user = useSelector((store) => store.user)

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071b13] text-emerald-100/60">
        Loading your profile…
      </div>
    )
  }

  const { firstName, lastName, age, gender, skills = [], photoUrl } = user

  return (
    <main className="min-h-screen bg-[#071b13] px-5 py-10 text-white">
      <div className="mx-auto mb-8 max-w-4xl text-center">
        <h1 className="text-3xl font-bold md:text-5xl">
          Your <span className="text-[#ff1493]">Profile</span>
        </h1>
        <p className="mt-3 text-emerald-100/60">This is how other developers see you.</p>
      </div>

      <article className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-emerald-800/50 bg-linear-to-br from-[#100339] via-[#250c03] to-[#0f0f00] shadow-xl md:grid-cols-[2fr_3fr]">
        <div className="relative min-h-96 bg-[#102c20]">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={`${firstName} ${lastName ?? ''}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold">
              {firstName?.[0]}
              {lastName?.[0]}
            </div>
          )}
        </div>

        <div className="p-8 md:p-10">
          <h2 className="break-words text-4xl font-bold capitalize">
            {firstName} {lastName}
          </h2>

          {(age || gender) && (
            <p className="mt-2 capitalize text-emerald-100/60">
              {[age && `${age} years old`, gender].filter(Boolean).join(', ')}
            </p>
          )}

          <h3 className="mt-8 font-semibold text-[#ff69b4]">About</h3>
          <p className="mt-2 leading-7 text-emerald-50/80">
            {user.about || 'No information available.'}
          </p>

          <h3 className="mt-8 font-semibold text-[#ff69b4]">Skills</h3>
          {skills.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-emerald-100/60">No skills added yet.</p>
          )}
        </div>
      </article>
    </main>
  )
}

export default Profile