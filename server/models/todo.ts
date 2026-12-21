import mongoose = require("mongoose");

export const todoSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true
    },
    done: {
        type: Boolean,
        default: false
    }
})

const todoItem = mongoose.model('todoItem', todoSchema);