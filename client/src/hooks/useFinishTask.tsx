import { useState } from "react"
import { finishTaskRequest } from "../services/apiServices";

export function useFinishTask() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    async function finishTask(_id: string): Promise<void>{
      setLoading(true);
      setError(null);
      try {
        await finishTaskRequest(_id);
      } catch(err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    return{ error, loading, finishTask }
}