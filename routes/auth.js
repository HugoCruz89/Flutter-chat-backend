/*
path api/login
*/

const {Router} = require("express");
const { crearUsuario,login,renewToken } = require("../controllers/auth");
const { check } = require("express-validator");
const { validarCampos } = require("../middlewares/validar-campos");
const { validarJWT } = require("../middlewares/validar-jwt");

const router = Router();

router.post('/new',[
  check('nombre','El nombre es obligatorio').not().isEmpty(),
  check('email','El email es obligatorio').isEmail(),
  check('password','El password debe ser de 6 caracteres').not().isEmpty().isLength({min:6}), 
  validarCampos,
],crearUsuario);


router.post('/',[
  check('nombre','El nombre es obligatorio').not().isEmpty(),
  check('password','El password debe ser de 6 caracteres').not().isEmpty().isLength({min:6}), 
],login);


router.get('/renew',validarJWT,renewToken);



module.exports = router;