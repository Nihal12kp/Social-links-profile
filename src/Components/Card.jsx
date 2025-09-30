import React from "react";
import { socialProfileIcons, listItems } from "../Constant/data";
import { FiArrowUpRight } from "react-icons/fi";

const Card = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl mt-10 overflow-hidden">
        {/* BG image */}
        <div className="h-32 w-full bg-gradient-to-tr from-blue-100 to-purple-100 flex items-center justify-center">
          <img
            src="/images/bg.svg"
            alt="background"
            className="object-cover h-32 w-full"
          />
        </div>

        {/* Profile image */}
        <div className="absolute left-1/2 top-20 transform -translate-x-1/2">
          <img
            src="/images/profile.jpg"
            alt="profile"
            className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="mt-20 flex flex-col items-center px-6 pb-6">
          <h1 className="text-2xl font-semibold">Muhammed Nihal</h1>
          <p className="text-sm text-gray-500 mt-1 text-center">
            Passionate Software Developer with experience in building web applications using modern technologies. I enjoy solving problems and learning new tools to create efficient and user-friendly solutions.
          </p>

          {/* Social icons */}
          <div className="flex space-x-3 mt-4">
            {socialProfileIcons.map((icon) => (
              <a
                key={icon.id}
                href={icon.url} // link to your social account
                target="_blank"
                rel="noopener noreferrer"
                aria-label={icon.label}
                className={`p-2 rounded-full bg-gray-100 hover:text-white transition ${icon.hoverColor}`}
              >
                <icon.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* List buttons */}
          <ul className="mt-7 w-full space-y-3">
            {listItems.map((item, idx) => (
              <li key={item.id}>
                <button
                  className={`flex items-center justify-between rounded-lg w-full py-3 px-5 text-[1rem] shadow-sm border border-gray-200 hover:bg-gray-100 focus:bg-gray-200 transition ${
                    idx === 1
                      ? "bg-gray-200 font-semibold"
                      : "bg-white font-medium"
                  }`}
                >
                  <span>{item.title}</span>
                  <span>
                    <FiArrowUpRight size={20} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Card;
