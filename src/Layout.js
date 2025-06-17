import React from "react";




function Layout({ children }){
    return(
        <div>
            <header className="title">
                <p>Todo-List</p>
            </header>
            <section className="add-item">
                <form>
                    <label htmlFor="myTextArea">Add item?</label><br />
                    <input id="input-todo-field" name="item" placeholder="type here"/><br />
                    <input style={{ margin: "5px" }} type="submit" value="submit"></input>
                </form>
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