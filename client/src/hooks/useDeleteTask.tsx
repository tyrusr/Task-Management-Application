import { useState } from 'react';
import { deleteTaskRequest } from '../services/apiServices.js';


export function useDeleteTask(){
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function deleteTask(_id){
        setLoading(true);
        setError(null);
        try {
            await deleteTaskRequest(_id)
            return true;
        } catch(err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return {error, loading, deleteTask};
};