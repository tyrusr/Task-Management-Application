import { useState } from "react";
import DOMpurify from 'dompurify';

export default function UpdateForm({ csrfToken, setRefresh }) {

    // creates a state for the task
    const [formData, setFormData] = useState({
        task: '',
    });

    const handleChange = (event) => {
        console.log(event.target.name, event.target.value);
        setFormData(prev => ({
            ...prev,
            [event.target.name]: event.target.value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Sanatizes user input
        const cleanTask = DOMpurify.sanitize(formData.task.trim());

        // Handles an invalid task
        if (!cleanTask) {
            alert("Invalid input!");
            return;
        }

        try{
            const res = await fetch('http://localhost:5000/api/updateList', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'CSRF-Token': csrfToken
                },
                credentials: 'include',
                body: JSON.stringify({ task: cleanTask })
            });
            const data = await res.json();
            console.log('Success:', data);

            setFormData({ task: '' });
            setRefresh(prev => !prev);
        } catch (err) {
            console.error('Error adding new task',err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="myTextArea">Add item?</label><br />
            <input 
            id="input-todo-field" 
            name="task" 
            placeholder="type here"
            value={formData.task}
            onChange={handleChange}
            maxLength={50}
            /><br />
            <input style={{ margin: "5px" }} type="submit" value="submit"></input>
        </form>
    )
}
