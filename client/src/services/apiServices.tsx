//import headers

interface TodoItem {
    _id: string;
    task: string;
    done: boolean;
}

interface ConfirmRes {
    success: boolean;
}
export async function getListRequest(): Promise<TodoItem[]> {
    try {
        const res = await fetch('http://localhost:5000/api/data', {
            method:"GET",
            headers: {
                "Content-Type": "application/json",
                //csrf token later
            },
            credentials: 'include',
        });

        if (!res.ok) {
            throw new Error ("Something went wrong");
        };

        const response = (await res.json()) as TodoItem[];
        return response;
    } catch(err) {
        throw err;
    }
}

export async function finishTaskRequest(_id: string): Promise<ConfirmRes> {
    try {
        const res = await fetch('http://localhost:5000/api/movetodone', {
            method:'PATCH',
            headers: {
                "Content-Type": "application/json",
                //add csrf token later
            },
            credentials: 'include',
            body: JSON.stringify({_id})
        });

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        const response = (await res.json()) as ConfirmRes;
        return response;

    } catch(err) {
        throw err;
    } 
}

export async function deleteTaskRequest(_id: string): Promise<ConfirmRes> {
    try {
        const res = await fetch('http://localhost:5000/api/deletetask', {
            method:"DELETE",
            headers:{
                "Content-Type":"application/json",
                //csrf token
            },
            credentials:'include',
            body: JSON.stringify({_id}),
        });

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        const response = (await res.json()) as ConfirmRes;
        return response;
        
    } catch(err) {
        throw err;
    }
}

interface Task {
    task: string;
}
export async function updateListRequest(task: Task): Promise<Task> {
    try {
        const res = await fetch('http://localhost:5000/api/updateList', {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json',
                //csrf token
            },
            credentials:'include',

            body: JSON.stringify({task}),
        });

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        const response = (await res.json()) as Task;
        return response;
    } catch(err) {
        throw err;
    }
}

