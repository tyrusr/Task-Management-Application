import UpdateForm from "./UpdateList";
import TodoList from "./TodoList";
import Done from "./Done";
import { useGetList } from "../hooks/useGetList";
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