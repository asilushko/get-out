import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Login from "./pages/Login/Login";
import LayOut from "./components/ui/LayOut/LayOut";
import ProtectedRoute from "./services/ProtectedRoute/ProtectedRoute";
import React from "react";
import { useState , useEffect} from "react";
function App(){


 const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const getData = async () => {
        setLoading(true);
        try {
            let res = await fetch("https://68c65fd9442c663bd026db89.mockapi.io/examin9");
            let data = await res.json();
            setData(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        getData();
    }, []);
    
    
    {
  return (
    <>
      <Routes>
        <Route    path="/"   
               element={    
                
                <LayOut>   {" "} 
                 <Home />{" "}</LayOut>       }
        />



        <Route
          path="/about"
          element={
            <LayOut>
              {" "}
              <About />{" "}
            </LayOut>
          }
        />


        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              {" "}
              <LayOut>
                {" "}
                <Contact />{" "}
              </LayOut>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>


      
    </>
  );
} 


}

export default App;
