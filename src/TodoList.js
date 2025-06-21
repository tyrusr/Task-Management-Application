
export default function TodoList({ items, onTaskDone }) {
    const todoItem = items.filter(item => !item.done);
    return(

        <div id="todo-container">
            <h1>Todo</h1>
            {todoItem.map((item, index) => (
                <ul>
                    <label>
                        <input
                            type="checkbox"
                            onChange={() => {
                                console.log("Checkbox clicked:", item._id);
                                onTaskDone(item._id)
                            }} 
                        />
                        <h1 key={item._id}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}