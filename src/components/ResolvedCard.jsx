import React from "react";
import Banner from "./Banner";

const ResolvedCard = ({ data }) => {
  console.log(data);
  return (
    <div className="rounded-xl p-5 bg-green-50">
      <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
      <p className="text-green-500 font-bold">Completed</p>
    </div>
  );
};

export default ResolvedCard;
