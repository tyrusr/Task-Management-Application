import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";
import Done from "./Done.js";

export default function Layout({ csrfToken, items, onTaskDone, setRefresh, onDelete}){
    return(
        <div>
            <div>
                <header className="title">
                    <p>Todo-List</p>
                </header>
                <section className="add-item">
                    <UpdateForm csrfToken={csrfToken} setRefresh={setRefresh} />
                </section>
            </div>
            <div className="Lists">
                <TodoList items={items} onTaskDone={onTaskDone} />
                <Done items={items} onDelete={onDelete}/>
            </div>
        </div>
    );
}