const { Schema, model } = require("mongoose");

const MensajeSchema = new Schema({
  de: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "Usuario",
  },
  para: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "Usuario",
  },
  mensaje: {
    type: String,
    required: true,
  },
},{
    timestamps: true,
});

MensajeSchema.method("toJSON", function () {

  const {__v,_id, ...object}= this.toObject();
  return object;
});

module.exports = model("Mensaje", MensajeSchema);