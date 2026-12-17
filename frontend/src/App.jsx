import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Auth from './pages/Auth';
import { use } from 'react';
import { useEffect } from 'react';

export const serverUrl = "http://localhost:6000";

function App() {

const dispatch = useDispatch();
  
useEffect(() => {
    const getUser = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/user/current-user", { withCredentials: true });
       
        dispatch(setUserData(result.data));
        console.log(result.data);

      } catch (error) {
        console.log(error);
        dispatch(setUserData(null));
      }
    }

     getUser();

  }, []);



  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/Auth" element={<Auth />} />
    </Routes>
  );
}

export default App;
