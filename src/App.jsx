import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Banner from "./components/Banner";

import { Suspense, useEffect, useState } from "react";
import CardContainer from "./components/CardContainer";
import { ToastContainer } from "react-toastify";

const loadData = () => fetch("/data.json").then((res) => res.json());
function App() {
  const [initial, setInitial] = useState([]);
  console.log(initial);
  const [taskItems, settaskItems] = useState([]);
  const [resolvedItems, setresolvedItems] = useState([]);
  // const [loading, setloading] = useState(true);
  // const [error, setError] = useState(null);
  useEffect(() => {
    loadData().then((data) => {
      setInitial(data);
    });
  }, []);

  const handleResolved = (data) => {
    const newResolvedItems = [...resolvedItems, data];
    console.log(data);
    setresolvedItems(newResolvedItems);
    const remaining = taskItems.filter((item) => item.id !== data.id);
    settaskItems(remaining);

    const index = initial.findIndex((item) => item.id === data.id);
    console.log(index);
    if (index !== -1) {
      const newCards = [...initial];
      newCards.splice(index, 1);
      console.log(newCards);
      setInitial(newCards);
    }
  };

  return (
    <>
      <div>
        <header className="w-11/12 mx-auto py-3">
          <Navbar></Navbar>
        </header>
        <section>
          <Banner resolvedItems={resolvedItems} initial={initial}></Banner>
        </section>
        <section>
          <Suspense fallback={"Loding..."}>
            <CardContainer
              resolvedItems={resolvedItems}
              setresolvedItems={setresolvedItems}
              initial={initial}
              setInitial={setInitial}
              handleResolved={handleResolved}
              taskItems={taskItems}
              settaskItems={settaskItems}
            ></CardContainer>
          </Suspense>
        </section>
        <section>
          <Footer></Footer>
        </section>
        <ToastContainer />
      </div>
    </>
  );
}

export default App;
