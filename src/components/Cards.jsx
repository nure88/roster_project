import { use, useState } from "react";
import CountBox from "./CountBox";
import Container from "./Container";
import Card from "./Card";
import { ToastContainer, toast } from "react-toastify";
const Cards = ({ callFetchPromiceFun }) => {
  const useCardData = use(callFetchPromiceFun);
console.log(useCardData);

  const [progress, setProgress] = useState([]);
  const [resolve, setResolve] = useState([]);
  const [proValue, setproValue] = useState(0);
  const [resValue, setresValue] = useState(0);

  const Handleclick = (title) => {
    console.log(title);
    
    toast(title);
    setProgress([...progress, title]);
    setproValue(proValue + 1);
  };

  const handleComplete = (item) => {
    setResolve([...resolve, item]);
    const compItem = progress.filter((pro) => pro !== item);
    setProgress(compItem);
    setresValue(resValue + 1);
    toast.success(item);
  };



  return (
    <div>
      <CountBox onProgress={proValue} onResove={resValue}/>

        <ToastContainer />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 md:grid-cols-12 bg-gray-100 p-6 mt-19">
          <div className="col-span-8 p-2">
          
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {useCardData.map((singleData) => (
                <Card key={singleData.id} singleData={singleData}
                onHandleclick={Handleclick}
                />
              ))}
            </div>
          </div>
          {/*  */}

          <aside className=" w-[200px] text-2xl text-gray-100 ml-14">
            {/* task status section start */}

            <div className="text-slate-600">

              <h2>Task status</h2>

              <div>
              {
                progress.length === 0 ? <p>There was error</p>: 
                progress.map((item) => (
                  <div className="bg-white p-2 grid">
                      <h2>Title: {item}</h2>
                      <button className="bg-green-500 px-4 py-1" onClick={() => handleComplete(item)}>Complete</button>
                    </div>
                ))
              }
                </div>
            </div>

            {/* resolve section start */}

            <div className="mt-10 lg[300px]">
              <h2>Resolved Task</h2>
              <div className="space-y-2">
                {
                  resValue.length === 0? <p>Resolve errror</p>:
                  resolve.map((title) => (
                         <div className="bg-gray-500 p-2 rounded-2xl w-[250px]] lg:w-[310px]">
                  <h2>Title:{title}</h2>

                </div>
                  ))
                }
              
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};

export default Cards;
