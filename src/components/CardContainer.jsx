import { useState } from "react";
import CustomerTicketsCard from "./cards/CustomerTicketsCard";
import CountBox from "./CountBox";
import ResolvedCard from "./ResolvedCard";
import { toast } from "react-toastify";

const CardContainer = ({
  initial,
  setInitial,
  resolvedItems,
  handleResolved,
  settaskItems,
  taskItems,
}) => {
  const handleClick = (data) => {
    toast.success("In Progress!");
    console.log(data);
    const isExist = taskItems.find((item) => item.id === data.id);
    if (isExist) {
      alert("Allready find");
      return;
    }
    const newtaskItems = [...taskItems, data];
    settaskItems(newtaskItems);
  };

  return (
    <div>
      <section className="w-11/12 mx-auto py-10 grid grid-cols-12 gap-5">
        <div className="lg:col-span-8">
          <h2 className="font-bold text-4xl">Ticket Cards</h2>

          <div className="space-y-5 grid lg:grid-cols-2 gap-5">
            {initial.map((data) => (
              <CustomerTicketsCard
                handleClick={handleClick}
                key={data.id}
                data={data}
                initial={initial}
                setInitial={setInitial}
              ></CustomerTicketsCard>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 space-y-5">
          <h1 className="font-bold text-4xl">Task Status</h1>
          <div className="shadow p-10 space-y-5">
            {taskItems.map((data) => (
              <CountBox
                handleResolved={handleResolved}
                key={data.id}
                data={data}
              ></CountBox>
            ))}
          </div>

          <h1 className="font-bold text-4xl">Resolved Task</h1>
          <div className="shadow p-10 space-y-5">
            {resolvedItems.map((data) => (
              <ResolvedCard key={data.id} data={data}></ResolvedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CardContainer;
