const itemJsonSchema = {
    type: "object",
    required: ["title", "description", "start_price"],
    additionalProperties: false, 
    properties: {
        title: {
            type: String,
            required: true,
            minlength: 5
        },
        description: {
            type: String,
            required: true,
            minlength: 20
        },
        start_price: {
            type: Number,
            required: true,
            min: 1
        },
        reserve_price: {
            type: Number
        }
    }
};