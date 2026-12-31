import { useState } from 'react';
import { deleteTaskRequest } from '../services/apiServices.js';


export function useDeleteTask(){
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    async function deleteTask(_id: string){
        setLoading(true);
        setError(null);
        try {
            await deleteTaskRequest(_id)
            return true;
        } catch(err) {
            const errorMessage = err instanceof Error ? err.message : "Something went wrong";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return {error, loading, deleteTask};
};