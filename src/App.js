import React, { useEffect, useState} from 'react';
import './App.css';
import Layout, { Sample } from './Layout';

//fetch(`${process.env.REACT_APP_API_URL}/items`);
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.slice(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}


function App() {
  const csrfToken = getCookie('XSRF-TOKEN')
  const [data, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  /*
  useEffect(() => {
    fetch('8/api/data')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);
  */
 
  useEffect(() => {
    fetch("http://localhost:5000/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((response) => response.json())
    .then((data) => {
      setData(data)
      console.log(data)
    })
    .catch((error) => {
      console.error('Error: ', error);
    });
  }, [refresh]);
  
  return (
    <Layout csrfToken={csrfToken}>
      <p>{data}</p>
      <p>testing</p>
      <Sample></Sample>
    </Layout>
  );
}

export default App;
