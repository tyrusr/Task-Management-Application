//headers
import { useState, useEffect } from "react";
import getList from '../services/apiServices'

//hook function
export function useGetList(){
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    function getList() {
        setLoading(true);
        setError(null);

        try {
            const res = getList();
            setData(res);
        } catch(err) {
            //handle error
        } finally {
            setLoading(false);
        }
    };

    return {data, error, loading, getList};
}