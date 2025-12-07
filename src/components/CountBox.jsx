import React from "react";

const CountBox = ({ data, handleResolved }) => {
  return (
    <div className="rounded-xl p-5 shadow hover:shadow-lg">
      <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
      <button
        onClick={() => handleResolved(data)}
        className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl px-6 mt-3 py-1 bg-green-500 text-white"
      >
        Complete
      </button>
    </div>
  );
};

export default CountBox;
