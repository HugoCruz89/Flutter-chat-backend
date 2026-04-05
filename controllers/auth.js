const { response } = require("express");
const bcrypt = require("bcryptjs");

const Usuario = require("../models/usuario");

const { generarJWT } = require("../helpers/jw");

const crearUsuario = async (req, res = response) => {
  const { email, password } = req.body;

  // Verificar si el email ya existe
  try {
    const existeEmial = await Usuario.findOne({ email });
    if (existeEmial) {
      return res.status(400).json({
        ok: false,
        msg: "El email ya existe",
      });
    }

    const usuario = new Usuario(req.body);

    // Encriptar contraseña
    const salt = bcrypt.genSaltSync();
    usuario.password = bcrypt.hashSync(password, salt);

    await usuario.save();

    const token = await generarJWT(usuario.id, usuario.nombre);

    res.json({
      ok: true,
      msg: usuario,
      token,
    });
  } catch (error) {
    console.error("Error al crear usuario:", error);
    return res.status(500).json({
      ok: false,
      msg: "Hable con el administrador",
    });
  }
};

const login = async (req, res = response) => {
  const { email, password } = req.body;

  try {
    const usuarioDB = await Usuario.findOne({ email });
    if (!usuarioDB) {
      return res.status(404).json({
        ok: false,
        msg: "Email no encontrado",
      });
    }

    const validPassword = bcrypt.compareSync(password, usuarioDB.password);
    if (!validPassword) {
      return res.status(400).json({
        ok: false,
        msg: "Password no válido",
      });
    }

    const token = await generarJWT(usuarioDB.id, usuarioDB.nombre);
    return res.json({
      ok: true,
      usuario: usuarioDB,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      ok: true,
      msg: "Hable con el administrador",
    });
  }
};

const renewToken = async (req, res = response) => {
  const { uid, name } = req;

  const token = await generarJWT(uid, name);

  const usuario = await Usuario.findById(uid);

  res.json({
    ok: true,
    usuario,
    token,
  });
};

module.exports = {
  crearUsuario,
  login,
  renewToken,
};
