//import headers
import { useState } from "react"
export function useFinishTask() {
    //states
}

//old code//////////////////////////////////////
  const [refresh, setRefresh] = useState(false);

  const handleTaskDone = async (_id) => {
    try {
      await fetch('http://localhost:5000/api/movetodone', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CSRF-Token': csrfToken,
        },
        credentials: 'include',
        body: JSON.stringify({_id})
      });

      setRefresh(prev => !prev);
    } catch (err) {
      console.log('Error changin task to done:', err);
    }
  };