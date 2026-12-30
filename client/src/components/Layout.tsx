import UpdateForm from "./UpdateList.js";
import TodoList from "./TodoList.js";
import Done from "./Done.js";
import { useGetList } from "../hooks/useGetList.js";
import { useEffect } from "react";

interface Item {
    _id: string;
    task: string;
    done: boolean;
}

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