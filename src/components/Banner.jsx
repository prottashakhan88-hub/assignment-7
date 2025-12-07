import React from "react";

const Banner = ({ initial, resolvedItems }) => {
  console.log(initial);

  const inprogressData = initial.filter(
    (element) => element.status == "In Progress"
  );
  console.log({ inprogressData });
  const resolvedData = initial.filter(
    (element) => element.status == "Resolved"
  );
  console.log({ resolvedData });
  return (
    <div className="mt-20 w-11/12 mx-auto px-10">
      <div className="grid  grid-cols-1 lg:grid-cols-2 gap-[20px] my-[80px]">
        <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-center py-10 h-[200px] box-1">
          <p className="font-bold text-4xl">In-Progress</p>
          <span className="font-bold text-4xl">{inprogressData.length}</span>
        </div>
        <div className="bg-gradient-to-r from-[#54CF68] to-[#00827A] text-center py-10 h-[200px] box-2">
          <p className="font-bold text-4xl">Resolved</p>
          <span className="font-bold text-4xl">{resolvedItems.length}</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;
