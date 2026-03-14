import { useState } from "react";
import Option from "./Option";
import logo from "./images/logo.svg";

function Question({ data, onNext, onPrev, behavior }) {
  const [val, setVal] = useState(-1);
  const [track, setTrack] = useState(0);

  const handleSetValue = (value, line) => {
    setVal(value);
    if (value === 4 || value === 1) {
      behavior(line);
    }
  };

  const handleNext = () => {
    setTrack(val);
    onNext(val);
    setVal(-1);
  };

  const handlePrev = () => {
    onPrev(track);
  };

  return (
    <div className="flex flex-col justify-center items-center w-[100%]">
      <img src={logo} alt="logo" className="w-[150px] h-[150px] mb-6" />
      <h2 className="text-2xl font-bold mb-4">{data.text}</h2>
      {data.options.map((opt, index) => (
        <Option
          opt={opt}
          key={index}
          fun={handleSetValue}
          selectedValue={val}
        />
      ))}
      <br />
      <div className="flex justify-center items-center w-[100%]">
        {data.no != 1 && (
          <button
            className="prev_btn absolute md:static bg-purple-600 text-white rounded-lg w-[50px] md:w-[180px] py-2 text-xl font-bold mr-4"
            onClick={handlePrev}
          >
            {" "}
            <span className="block md:hidden"><i className="fa-solid fa-chevron-left"></i></span>
            <span className="hidden md:block">Previous</span>
          </button>
        )}
        <button
          className="next_btn absolute md:static bg-purple-600 text-white rounded-lg w-[180px] py-2 text-xl font-bold"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Question;
