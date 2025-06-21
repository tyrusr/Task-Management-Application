import React from "react";
import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";

function Layout({ csrfToken }){
    return(
        <div>
            <header className="title">
                <p>Todo-List</p>
            </header>
            <section className="add-item">
                <UpdateForm csrfToken={csrfToken} />
            </section>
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