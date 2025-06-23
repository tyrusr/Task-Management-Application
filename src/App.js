import React, { useEffect, useState} from 'react';
import './App.css';
import Layout from './components/Layout';
import { getCookie } from './utils/cookies';

function App() {
  const csrfToken = getCookie('XSRF-TOKEN')
  const [items, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);
 
  useEffect(() => {
    fetch("http://localhost:5000/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        'X-CSRF-Token': csrfToken,
      },
    })
    .then((response) => response.json())
    .then((data) => {
      setData(data)
    })
    .catch((error) => {
      console.error('Error: ', error);
    });
  }, [refresh, csrfToken]);

  const handleTaskDone = async (_id) => {
    try {
      await fetch('http://localhost:5000/api/movetodone', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({_id})
      });

      setRefresh(prev => !prev);
    } catch (err) {
      console.log('Error changin task to done:', err);
    }
  };

  const handleDeleteTask = async (_id) => {
    try {
      await fetch('http://localhost:5000/api/deletetask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({_id})
      });

      setRefresh(prev => !prev);
    } catch (err) {
      console.log('Error deleting done task:', err);
    }
  }
  
  
  return (
    <Layout csrfToken={getCookie('XSRF-TOKEN')} items={items} onTaskDone={handleTaskDone} onDelete={handleDeleteTask} setRefresh={setRefresh}>
    </Layout>
  );
}

export default App;
