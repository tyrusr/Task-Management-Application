export default function Done({ items }) {
    const doneItem = items.filter(item => item.done);
    return(

        <div id="done-container">
            <h1>Done</h1>
            {doneItem.map((item, index) => (
                <ul>
                    <h1 key={item._id}> {item.task}</h1>
                </ul>
            ))}
        </div>
    );
}