
export default function TodoList({ items }) {
    const todoItem = items.filter(item => !item.done);
    return(

        <div id="todo-container">
            {todoItem.map((item, index) => (
                <ul>
                    <h1 key={item._id}> {item.task}</h1>
                </ul>
            ))}
        </div>
    );
}