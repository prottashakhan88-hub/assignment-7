import React from "react";

const CustomerTicketsCard = ({ data, initial, setInitial, handleClick }) => {
  // console.log(data);
  // const handleClick = (data) => {
  //   console.log(data, "card click");

  //   // const expectedData = initial.find((elem) => elem.id == data.id);
  //   // console.log(expectedData);
  // };
  return (
    <div
      onClick={() => handleClick(data)}
      className="p-5 rounded-xl shadow-xl relative space-y-3"
    >
      <div className="flex flex-row justify-between items-end gap-5 p-4">
        <p className="font-bold text-2xl">{data.title}</p>
        <h1
          className={`font-bold bg rounded-2xl ${
            data.status == "In Progress"
              ? "text-yellow-500 bg-yellow-100"
              : data.status == "Open"
              ? "text-green-500 bg-green-100"
              : "text-red-500 bg-red-100"
          }`}
        >
          {data.status}
        </h1>
      </div>
      <h2 className="">
        {data.description} {data.customer}
      </h2>
      <div className="mt-3 text-xs flex flex-row justify-between items-end gap-5">
        <h2>{data.id}</h2>
        <h4
          className={`font-bold ${
            data.priority == "High"
              ? "text-red-500"
              : data.priority == "Medium"
              ? "text-yellow-500"
              : "text-green-500"
          }`}
        >
          {data.priority}priority
        </h4>
        <p className="font-bold">{data.createdAt}</p>
      </div>
    </div>
  );
};

export default CustomerTicketsCard;
