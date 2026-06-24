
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

