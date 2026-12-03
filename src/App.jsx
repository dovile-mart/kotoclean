
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Home from "./pages/Home";
import Manager from "./pages/Manager";
import Employee from "./pages/Employee";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
    if (loading) {
      return <p>Ladataan...</p>
    }

  return (
    <BrowserRouter basename="/kotoclean">
      <Routes>
        <Route path="/" element={user ? <Employee/> : <Home />} />
        <Route path="/manager" element={user ? <Manager /> : <Home/>} />
        <Route path="/employee" element={user ? <Employee /> : <Home/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
