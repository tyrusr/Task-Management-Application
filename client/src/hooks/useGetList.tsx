import { useState } from "react";
import { getListRequest } from '../services/apiServices'

interface TodoItem {
    _id: string;
    task: string;
    done: boolean;
}

export function useGetList(){
    const [data, setData] = useState<TodoItem[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);


    async function getList() {
        setLoading(true);
        setError(null);

        try {
            const res = await getListRequest();
            setData(res);
        } catch(err) {
            const errorMessage: string = err instanceof Error ? err.message : "Something went wrong";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };
    

    return {data, error, loading, getList};
}