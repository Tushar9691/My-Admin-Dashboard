import { useState } from 'react';
import Admin from './Admin';
import Useredit from './Useredit';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import userService from './userService'
function App() {
  return (
    <>
      <Router>
      
        <Routes>
        {/* <Route path="/" element={<userService />} /> */}
          <Route path="/" element={<Admin />} />
          <Route path="/useredit/:id" element={<Useredit />} />
        
        </Routes>
      </Router>
    </>
  );
}

export default App;
