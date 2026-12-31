//import React, { useEffect, useState} from 'react';
import './App.css';
import Layout from './components/Layout';
import { useCSRFToken } from './hooks/useCSRFToken.js';

//import Layout from './components/Layout';
//import { getCookie } from './utils/cookies';

function App() {
  useCSRFToken();
  //const csrfToken = getCookie('XSRF-TOKEN');
  //const [csrfToken, setCsrfToken] = useState('');
  //const [items, setData] = useState([]);
  //const [refresh, setRefresh] = useState(false);

  //needs update, currently recieves the csrf token as json and then sets in state, should be in cookie not in state or local storage
  /*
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
  
  
  return (
    <Layout csrfToken={csrfToken} items={items} onTaskDone={handleTaskDone} onDelete={handleDeleteTask} setRefresh={setRefresh}>
    </Layout>
  );
  */
  return (
    <Layout/>
  );
}

export default App;