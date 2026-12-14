//import { useState } from "react";
import { useUpdateList } from "../hooks/useUpdateList";
import { useGetList } from "../hooks/useGetList";


export default function UpdateForm({getList}){
    const { updateList } = useUpdateList();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const data = new FormData(form);
        const cleanTask = String(data.get("task") ?? "").trim();

        if (!cleanTask) {
            alert("Invalid input!");
            return;
        }

        const update = await updateList({task: cleanTask});
        if (update) {
            form.reset();
            await getList()
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="input-todo-field">Add item?</label><br />
            <input 
            id="input-todo-field" 
            name="task" 
            placeholder="type here"
            maxLength={50}
            minLength={1}
            required
            /><br />
            <input style={{ margin: "5px" }} type="submit" value="submit"></input>
        </form>
    )

}
