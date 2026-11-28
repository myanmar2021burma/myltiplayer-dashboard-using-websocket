
const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
  },
});

let playerScores = [];

io.on("connection", (socket) => {
  console.log("Client ချိတ်လာပြီ:", socket.id);

  // Client အသစ်ချိတ်လာတာနဲ့ လက်ရှိ player list ပို့မယ်
  socket.emit("playerScores", playerScores);

  // Client ဆီက scores လက်ခံမယ်
  socket.on("scores", (scores) => {
    playerScores = playerScores.filter(
      (p) => p.id !== socket.id
    );

    playerScores.push({
      ...scores,
      id: socket.id,
    });

    console.log("လက်ရှိ players:", playerScores);

    // ချိတ်ထားတဲ့ Client အားလုံးဆီ ပို့မယ်
    io.emit("playerScores", playerScores);
  });

  // Client ထွက်သွားတဲ့အခါ
  socket.on("disconnect", (reason) => {
    console.log(
      "Client ထွက်သွားပြီ:",
      socket.id,
      "| အကြောင်းရင်း:",
      reason
    );

    playerScores = playerScores.filter(
      (p) => p.id !== socket.id
    );

    io.emit("playerScores", playerScores);
  });

}); // ဒီနေရာမှာ io.on() ကို ပိတ်ပေးရမယ်

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});
