import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";
import Done from "./Done.js";
import { useGetList } from "../hooks/useGetList.js";
import { useEffect } from "react";

export default function Layout(){
    const { data, getList } = useGetList();

    useEffect(() => {
        getList();
    },[]);

    return(
        <div>
            <div>
                <header className="title">
                    <p>Todo-List</p>
                </header>
                <section className="add-item">
                    <UpdateForm getList={getList} />
                </section>
            </div>
            <div className="Lists">
                <TodoList data={data} getList={getList} />
                <Done data={data} getList={getList}/>
            </div>
        </div>
    );
}

//old
/*
return(
        <div>
            <div>
                <header className="title">
                    <p>Todo-List</p>
                </header>
                <section className="add-item">
                    <UpdateForm getList={getList} />
                </section>
            </div>
            <div className="Lists">
                <TodoList items={items} onTaskDone={onTaskDone} />
                <Done items={items} onDelete={onDelete}/>
            </div>
        </div>
    );
*/