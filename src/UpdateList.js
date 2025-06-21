import React, { /*useEffect,*/ useState } from "react";
//import React, {useState} from "react";

export default function UpdateForm({ csrfToken, setRefresh }) {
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
        try{
            const res = await fetch('http://localhost:5000/api/updateList', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrfToken
                },
                body: JSON.stringify(formData)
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
            /><br />
            <input style={{ margin: "5px" }} type="submit" value="submit"></input>
        </form>
    )
}
