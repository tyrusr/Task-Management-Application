import { useState } from "react";
import { updateListRequest } from "../services/apiServices";

interface Task {
    task: string;
}

export function useUpdateList() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    async function updateList(task: Task): Promise<boolean> {
        setLoading(true);
        setError(null);
        try {
            await updateListRequest(task);
            return true;
        } catch(err) {
            const errorMessage = err instanceof Error ? err.message : "Something went wrong";
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        };
    };

    return { error, loading, updateList }
};