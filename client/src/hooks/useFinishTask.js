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
        await finishTask(_id);
      } catch(err) {
        //handle error
      } finally {
        setLoading(false);
      }
    }

    return{ error, loading, finishTask }
}