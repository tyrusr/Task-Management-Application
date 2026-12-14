//import headers
import { useEffect } from "react";
import { useGetList } from "../hooks/useGetList";
import { useDeleteTask } from "../hooks/useDeleteTask";
//import delete task hook

export default function Done() {
    const {data, error, loading, getList} = useGetList();
    const {error: delError, loading: delLoading, deleteTask} = useDeleteTask();

    useEffect(() => {
        getList()
    }, [])

    async function onDelete(_id) {
        await deleteTask(_id);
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