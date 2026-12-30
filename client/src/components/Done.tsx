import { useGetList } from "../hooks/useGetList";
import { useDeleteTask } from "../hooks/useDeleteTask";

interface Item {
    _id: string;
    task: string;
    done: boolean;
}
interface Props {
    getList: () => Promise<void>;
    data: Item[] | null;
}
export default function Done({data, getList}: Props) {
    const { error, loading } = useGetList();
    const {error: delError, loading: delLoading, deleteTask} = useDeleteTask();

    async function onDelete(_id: string) {
        await deleteTask(_id);
        await getList();
    }

    if (!data) {
        return null; 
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