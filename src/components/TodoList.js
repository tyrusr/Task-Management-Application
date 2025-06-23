
export default function TodoList({ items, onTaskDone }) {

    // Ensures the items marked as done dont go to the todo list side
    const todoItem = items.filter(item => !item.done);
    return(

        <div id="todo-container">
            <h1>Todo</h1>
            {todoItem.map((item, index) => (
                <ul>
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
                        <h1 style={{margin: '10px'}} key={item._id}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}