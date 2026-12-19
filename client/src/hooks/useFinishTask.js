//import headers
import { useState } from "react"
import { finishTaskRequest } from "../services/apiServices";
export function useFinishTask() {
    //const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function finishTask(_id){
      setLoading(true);
      setError(null);
      try {
        await finishTaskRequest(_id);
      } catch(err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    return{ error, loading, finishTask }
}