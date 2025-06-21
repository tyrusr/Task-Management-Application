import React, { useEffect, useState} from 'react';
import './App.css';
import Layout, { Sample } from './Layout';
//import TodoList from './TodoList';

//fetch(`${process.env.REACT_APP_API_URL}/items`);

//rename all the files to make them pascal case not camel case and the component names as well

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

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
  const [items, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);
 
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
      console.log(items)
    })
    .catch((error) => {
      console.error('Error: ', error);
    });
  }, [refresh]);
  
  return (
    <Layout csrfToken={csrfToken} items={items}>
      <p>{items}</p>
      <p>testing</p>
      <Sample></Sample>
    </Layout>
  );
}

export default App;
