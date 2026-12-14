import { useState } from "react";
import { updateListRequest } from "../services/apiServices";

export function useUpdateList() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function updateList({task}) {
        setLoading(true);
        try {
            await updateListRequest(task)
        } catch(err) {
            //handle error
        } finally {
            setLoading(false);
        };
    };

    return { data, error, loading, updateList }
};