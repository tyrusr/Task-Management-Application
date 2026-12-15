import { useGetList } from "../hooks/useGetList";

export default function TodoList({data, getList}) {
    const { error, loading } = useGetList();
    
    const todoItem = data.filter(item => !item.done);

    async function onTaskDone(_id) {
        //call the hook function to handle changing task from doing to done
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