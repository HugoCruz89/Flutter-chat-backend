const { Schema, model } = require("mongoose");

const UsuarioSchema = new Schema({
  nombre: {
    type: String,
    required: [true, "El nombre es obligatorio"],
  },
  email: {
    type: String,
    required: [true, "El email es obligatorio"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "El password es obligatorio"],
    minlength: [6, "El password debe ser de 6 caracteres"],
  },
  online: {
    type: Boolean,
   default: false,
  },
});

UsuarioSchema.method("toJSON", function () {

  const {__v,_id, password, ...object}= this.toObject();
  object.uid = _id;
  return object;
});

module.exports = model("Usuario", UsuarioSchema);