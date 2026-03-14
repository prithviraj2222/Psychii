import Line from "./Line";

function Result({total, max, name, behavior}) {
    const percentage = (total / max) * 100;

    return (
    <div>
      <h1>Quiz Completed !</h1>
      <br />
      <h2>{name}</h2>
      <p>Total Score: {total} / {max}</p>
      <p>Total Score: {percentage.toFixed(2)}%</p>
      <br />
      {
        behavior.map((ele, index) => (
          <Line ele={ele} key={index}/>
        ))
      }
     </div>
  );
  }
  
  export default Result