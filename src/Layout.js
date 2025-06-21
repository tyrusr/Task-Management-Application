import React from "react";
import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";
import Done from "./Done.js";

function Layout({ csrfToken, items, onTaskDone, setRefresh}){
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
                <Done items={items} />
            </div>
        </div>
    );
}

function Sample(){
    return(
        <div>
            <div>sample testing for purposes</div>
        </div>
    );
}

export default Layout;
export { Sample };