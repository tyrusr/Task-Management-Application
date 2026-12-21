import type { ErrorMessage } from "express-validator/lib/base.js";
import todoItem from "../models/todo.js";
import { Todo } from "../models/todo.js";
import type { Request, Response } from "express";

type todoItem = Todo[];

// Gets all the todo list items
const getData  = async (req: Request, res: Response): Promise<Items | errorMessage> => {
    try{
        const allItems: Items = await todoItem.find({});
        if (allItems.length === 0) { // returns empty list if db is empty
            res.status(200).json([]);
        } else {
            res.status(200).json(allItems);
        }
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "something went wrong";
        res.status(500).json({ message: errorMessage});
    }
}


const updateList = async (req, res) => {
    try {
        const { task } = req.body; // Deconstructor to ensure integrity of the data from the user
        const newitem = new todoItem({
            task: task,
        })
        const savedItem = await newitem.save();
        res.status(201).json(savedItem);
    } catch (err) {
        console.log('Error updating list:', err);
        res.status(500).json({ message: 'Failed to add item' });
    }
};

const moveItem = async (req, res) => {
    const { _id } = req.body;
    console.log(_id);
    try {
        await todoItem.findByIdAndUpdate(_id, {done: true});
        res.json({ success: true });
    } catch (err) {
        console.log('Error changing task to done:', err);
        res.status(500).json({ message: 'Failed to change task from todo to done'})
    }
};

const deleteItem = async (req, res) => {
    const { _id } = req.body;
    console.log('delete task ran')
    try {
        await todoItem.findByIdAndDelete(_id);
        res.json({ success: true });
    } catch (err) {
        console.log('Error deleting task:', err);
        res.status(500).json({ message: 'Failed to delete item'})
    }
};

module.exports = { getData, updateList, moveItem, deleteItem };