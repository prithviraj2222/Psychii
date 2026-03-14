function Option({ opt, index, fun, selectedValue }) {

  return (
    <div className="option mb-4">
            <input
              type="radio"
              value={opt.points}
              name={`question-${index}`}
              id={opt.points}
              checked={selectedValue === opt.points}
              onChange={() => fun(opt.points, opt.line)}
              className="hidden peer"
            />
            <label
              htmlFor={opt.points}
              className="flex items-center gap-2 p-2 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4 text-justify"
            >
              {opt.text}
            </label>
    </div>
  );
}

export default Option;
