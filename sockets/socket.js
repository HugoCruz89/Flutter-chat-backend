const { io } = require("../index");
const { comprobarJWT } = require("../helpers/jw");
const {
  usuarioConectado,
  usuarioDesconectado,
  grabarMensaje,
} = require("../controllers/socket");
// mensaje de sockets
io.on("connection", (client) => {
  const [validdo, uid] = comprobarJWT(client.handshake.headers["x-token"]);

  if (!validdo) {
    return client.disconnect();
  }
  usuarioConectado(uid);
 
  // ingresar al usuario a una sala en particular
  // sala global, client.id, uid
  client.join(uid);

  client.to(uid).emit("mensaje", {
    msg: "Bienvenido al servidor",
  });
  
  client.on("disconnect", () => {
    usuarioDesconectado(uid);
  });


  client.on("mensaje-personal",async (payload) => {
    console.log(payload);
    await grabarMensaje(payload);
    io.to(payload.para).emit("mensaje-personal", payload);
  });

 
});
