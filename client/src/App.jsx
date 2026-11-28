
import { useEffect, useState } from "react";
import { socket } from "./socket";
import "./App.css";
import Input from "./component/Input";

function App() {
  const [score, setScores] = useState({});

  console.log("App render ဖြစ်ပြီ");

  function handleInput(event) {
    const { name, value } = event.target;

    const currentObj = { [name]: value };

    setScores((prev) => ({
      ...prev,
      ...currentObj,
    }));
  }
   function sendScores() {
        socket.emit("scores", score);
       }
     const [scores, setAllScores] = useState([]);
    useEffect(() => {
    function onConnect() {
      console.log("Server နဲ့ ချိတ်မိပြီ! id =", socket.id);
    }

    socket.on("connect", onConnect);
    socket.on("playerScores", setAllScores);

    return () => {
      socket.off("connect", onConnect);
      socket.off("playerScores", setAllScores);
    };
  }, []);
  return (
    <>
      <h1>React Multiplayer Dashboard</h1>

      <Input
        name="name"
        placeholder="Enter your Name"
        handleInput={handleInput}
      />

      <Input
        name="score"
        placeholder="Enter your Score"
        handleInput={handleInput}
      />
        
             <button className="send-scores" onClick={sendScores}>
        Publish Score
      </button>
           {scores.length > 0 ? (
        <table>
          <tbody>
            <tr>
              <th>Name</th>
              <th>Score</th>
            </tr>

            {scores.map((player) => (
              <tr key={player.id}>
                <td>{player?.name}</td>
                <td>{player?.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <></>
      )}
    </>
  );
}

export default App;
