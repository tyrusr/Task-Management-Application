import mongoose = require("mongoose");

interface Todo {
    task: string;
    done: boolean;
}
const todoSchema = new mongoose.Schema<Todo>({
    task: {
        type: String,
        required: true
    },
    done: {
        type: Boolean,
        default: false
    }
})

const todoItem = mongoose.model<Todo>('todoItem', todoSchema);

export default todoItem;