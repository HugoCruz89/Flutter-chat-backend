const jwt = require('jsonwebtoken');

const validarJWT = (req, res, next) => {
    
  const token = req.header('x-token');
  console.log("🚀 ~ validarJWT ~ token:", token)

  if (!token) {
    return res.status(401).json({
      ok: false,
      msg: 'No hay token en la petición'
    });
  }

  try {
    const { uid } = jwt.verify(token, process.env.JWT_KEY);
    console.log("🚀 ~ validarJWT ~ uid:", uid)
    req.uid = uid;
    next();
  } catch (error) {

    console.error("Error en validarJWT:", error);
    return res.status(401).json({
      ok: false,
      msg: 'Token no válido'
    });
  }
};

module.exports = {
  validarJWT
};