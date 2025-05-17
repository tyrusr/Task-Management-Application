import React from "react";


function Layout({ children }){
    return(
        <div>
            <header className="title">
                <p>Todo-List</p>
            </header>
            <nav>
                <div>
                    <p>sample1</p>
                </div>
                <div>
                    <p>sample2</p>
                </div>
                <div>
                    <p>sample3</p>
                </div>
                <div>
                    {children}
                </div>
            </nav>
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