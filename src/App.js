import React, { useEffect, useState} from 'react';
import './App.css';
import Layout, { Sample } from './Layout';

//fetch(`${process.env.REACT_APP_API_URL}/items`);


function App() {
  const [data, setData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/data')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);
  /*
  useEffect(() => {
    fetch("/api/getlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then((response) => response.json())
    .then((data) => {
      setData(data);
      console.log('this', setData);
    })
    .catch((error) => {
      console.error('Error: ', error);
    });
  }/*, [refresh]/);*/
  
  return (
    <Layout>
      {data && <p>{data.message} yes</p>}
      <p>testing</p>
      <Sample></Sample>
    </Layout>
  );
}

export default App;
