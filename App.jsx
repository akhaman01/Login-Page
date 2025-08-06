import React from 'react'

import './App.css'
import Register from './components/Register';
import Login from './components/Login';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router";
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './components/Dashboard';

function App() {
 

  return (
    <>
          <Router>
            <Routes>
              <Route path = "/" element = {<Navigate to = "/login" />} />
              <Route path = "/login" element = {<Login />} />
              <Route path = "/register" element ={<Register/>} />
              <Route path = "/dashboard"
              element = {
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } />
            </Routes>
          </Router>
    </>
  )
}

export default App
