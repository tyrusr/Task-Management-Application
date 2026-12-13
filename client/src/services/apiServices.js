//import headers

export async function getList() {
    try {
        const res = await fetch('http://localhost:5000/api/data', {
            method:"GET",
            headers: {
                "Content-Type": "Application/Json",
                //csrf token later
            },
            credentials: 'include',
        });

        if (!res.ok) {
            throw new Error ("Something went wrong");
        };

        const response = await res.json();
        return response;
    } catch(err) {
        //handle error
    }
}