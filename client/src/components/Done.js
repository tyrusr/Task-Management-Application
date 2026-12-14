//import headers
import { useEffect } from "react";
import { useGetList } from "../hooks/useGetList";
//import delete task hook

export default function Done() {
    const {data, error, loading, getList} = useGetList();

    useEffect(() => {
        getList()
    }, [])

    async function onDelete(_id) {
        //call delete task hook when made
        await getList();
    }

    const doneItem = data.filter(item => item.done);

    return(
        <div id="done-container">
            {/* add error messsage here*/}
            <h1>Done</h1>
            {doneItem.map((item, index) => (
                <ul key={item._id}>
                    <label id="list-done">
                        <button
                        style={{margin: '10px', background: 'none', border: 'none', padding: 0, outline: 'none'}}
                        onClick={() => onDelete(item._id)}
                        aria-label={`Delete ${item.task}`}
                        >🗑️</button>
                        <h1 style={{margin: '10px'}}> {item.task}</h1>
                    </label>
                </ul>
            ))}
        </div>
    );
}