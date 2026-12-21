//headers
import { useState } from "react";
import { getListRequest } from '../services/apiServices'

//hook function
export function useGetList(){
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


    async function getList() {
        setLoading(true);
        setError(null);

        try {
            const res = await getListRequest();
            setData(res);
        } catch(err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };
    

    return {data, error, loading, getList};
}