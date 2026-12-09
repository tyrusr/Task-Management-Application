import React, { useEffect, useState} from 'react';
import './App.css';
import Layout from './components/Layout';
import { getCookie } from './utils/cookies';

function App() {
  //const csrfToken = getCookie('XSRF-TOKEN');
  const [csrfToken, setCsrfToken] = useState('');
  const [items, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  //needs update, currently recieves the csrf token as json and then sets in state, should be in cookie not in state or local storage
  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        fetch("http://localhost:5000/api/getCsrfToken", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: 'include'
        })
          .then((response) => response.json())
          .then((data) => {
            setCsrfToken(data.csrfToken)
          })
          .catch((err) => {
            console.log("Error: ", err);
          });
      } catch(err) {
        console.log("Error: ", err);
      }
    };

    fetchCsrfToken();
  }, []);
 
  useEffect(() => {
    if (!csrfToken) return;

    fetch("http://localhost:5000/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        'CSRF-Token': csrfToken,
      },
      credentials: 'include'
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

  const handleDeleteTask = async (_id) => {
    try {
      await fetch('http://localhost:5000/api/deletetask', {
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
      console.log('Error deleting done task:', err);
    }
  }
  
  
  return (
    <Layout csrfToken={csrfToken} items={items} onTaskDone={handleTaskDone} onDelete={handleDeleteTask} setRefresh={setRefresh}>
    </Layout>
  );
}

export default App;
