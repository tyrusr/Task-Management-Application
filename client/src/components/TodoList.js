import { useEffect } from "react";
import { useGetList } from "../hooks/useGetList";

export default function TodoList() {
    const {data, error, loading, getList} = useGetList();

    useEffect(() => {
        getList();
    }, []);
    
    const todoItem = data.filter(item => !item.done);

    async function onTaskDone(_id) {
        await getList(_id);
    }

    return(
        <div id="todo-container">
            {/* add error messsage here*/}
            <h1>Todo</h1>
            {todoItem.map((item, index) => (
                <ul key={item._id}>
                    <label id="list-todo">
                        <input 
                            style={{margin: '10px'}}
                            type="checkbox"
                            checked={item.done}
                            onChange={() => {
                                console.log("Checkbox clicked:", item._id);
                                onTaskDone(item._id)
                            }} 
                        />
                        <h1 style={{margin: '10px'}}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}

/*
  const handleTaskDone = async (_id) => {
    try {
      await fetch('http://localhost:5000/api/movetodone', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CSRF-Token': csrfToken,
        },
        credentials: 'include',
        body: JSON.stringify({_id})
      });

      setRefresh(prev => !prev);
    } catch (err) {
      console.log('Error changin task to done:', err);
    }
  };
export default function TodoList({ items, onTaskDone }) {

    // Ensures the items marked as done dont go to the todo list side
    const todoItem = items.filter(item => !item.done);
    return(

        <div id="todo-container">
            <h1>Todo</h1>
            {todoItem.map((item, index) => (
                <ul key={item._id}>
                    <label id="list-todo">
                        <input 
                            style={{margin: '10px'}}
                            type="checkbox"
                            checked={item.done}
                            onChange={() => {
                                console.log("Checkbox clicked:", item._id);
                                onTaskDone(item._id)
                            }} 
                        />
                        <h1 style={{margin: '10px'}}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}
    */