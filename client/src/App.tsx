import './App.css';
import Layout from './components/Layout';
import { useCSRFToken } from './hooks/useCSRFToken';

function App() {
  useCSRFToken();

  return (
    <Layout/>
  );
}

export default App;