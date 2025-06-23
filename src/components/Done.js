export default function Done({ items,onDelete }) {
    const doneItem = items.filter(item => item.done);
    return(

        <div id="done-container">
            <h1>Done</h1>
            {doneItem.map((item, index) => (
                <ul>
                    <label id="list-done">
                        <button
                        style={{margin: '10px', background: 'none', border: 'none', padding: 0, outline: 'none'}}
                        onClick={() => onDelete(item._id)}
                        aria-label={`Delete ${item.task}`}
                        >🗑️</button>
                        <h1 style={{margin: '10px'}} key={item._id}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}