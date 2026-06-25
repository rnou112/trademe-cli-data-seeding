import mongoose from 'mongoose';

const itemJsonSchema ={
  type: "object",
  required: ["title", "description", "start_price"],
  additionalProperties: false,
  properties: {
    title: {
      type: "string",
      minLength: 5
    },
    description: {
      type: "string",
      minLength: 10
    },
    start_price: {
      type: "integer",
      minimum: 1
    },
    reserve_price: {
      type: "integer",
      minimum: { $data: "1/start_price" }
    }
  }
}

export const itemsArraySchema = {
  type: "array",
  items: itemJsonSchema
};

// TBD : Write code to convert json schema to mongoose schema
/*
const mongooseItemDefinition = createMongooseSchema (itemJsonSchema);
export const itemSchema = new mongoose.Schema(mongooseItemDefinition);
*/

export const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 5
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 10
  },
  start_price: {
    type: Number,
    required: true,
    min: 1
  },
  reserve_price: {
    type: Number
  }
});

// Create a compound text index
itemSchema.index({ title: "text", description: "text" });

export const Item = mongoose.model("Item", itemSchema);
