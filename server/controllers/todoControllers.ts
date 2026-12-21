import todoItem from "../models/todo.js";
import type { Request, Response } from "express";



// Gets all the todo list items
export const getData  = async (req: Request, res: Response): Promise<void> => {
    try{
        const allItems = await todoItem.find({});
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

interface Task {
    task: string;
}

export const updateList = async (req: Request< Record<string, never>, {}, Task>, res: Response): Promise<void> => {
    try {
        const { task } = req.body; // Deconstructor to ensure integrity of the data from the user
        
        const newitem = new todoItem({
            task: task,
        })
        const savedItem = await newitem.save();
        res.status(201).json(savedItem);
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "something went wrong";
        res.status(500).json({ message: errorMessage });
    }
};

type Id = { _id: string };

export const moveItem = async (req: Request<Record<string, never>, {}, Id>, res: Response): Promise<void> => {
    const { _id } = req.body;

    try {
        await todoItem.findByIdAndUpdate(_id, {done: true});
        res.status(200).json({ success: true });
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "something went wrong";
        res.status(500).json({ message: errorMessage});
    }
};

export const deleteItem = async (req: Request<Record<string, never>, {}, Id>, res: Response): Promise<void> => {
    const { _id } = req.body;

    try {
        await todoItem.findByIdAndDelete(_id);
        res.status(200).json({ success: true });
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "something went wrong";
        res.status(500).json({ message: errorMessage})
    }
};