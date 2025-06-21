import React from "react";
import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";
import Done from "./Done.js";

function Layout({ csrfToken, items }){
    return(
        <div>
            <div>
                <header className="title">
                    <p>Todo-List</p>
                </header>
                <section className="add-item">
                    <UpdateForm csrfToken={csrfToken} />
                </section>
            </div>
            <div className="Lists">
                <TodoList items={items} />
                <done items={items} />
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