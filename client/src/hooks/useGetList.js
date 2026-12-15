//headers
import { useState, useEffect } from "react";
import getListRequest from '../services/apiServices'

//hook function
export function useGetList(_id){
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function getList() {
        setLoading(true);
        setError(null);

        try {
            const res = await getListRequest(_id);
            setData(res);
        } catch(err) {
            //handle error
        } finally {
            setLoading(false);
        }
    };
    

    return {data, error, loading, getList};
}