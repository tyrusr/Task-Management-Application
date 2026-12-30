import { useGetList } from "../hooks/useGetList";
import { useFinishTask } from "../hooks/useFinishTask";

interface Item {
    _id: string;
    task: string;
    done: boolean;
}

interface Props {
    getList: () => Promise<void>;
    data: Item[] | null;
}

export default function TodoList({data, getList}: Props) {
    const { error, loading } = useGetList();
    const { error: finishError, loading: finishLoading, finishTask } = useFinishTask();
    
    if (!data) {
        return null; 
    }
    
    const todoItem = data.filter(item => !item.done);

    async function onTaskDone(_id: string) {
        await finishTask(_id);
        await getList();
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