import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import PrivateRoute from './components/Privatemanage'; 
import ManageUserForm from './components/ManageUserForm';
import Manageuser from './components/Manageuser';
import SearchEventMain from './components/SearchEventMain';
import LoginForm from './components/LoginForm';
import Header from './components/Header';
import MovieDetailss from './components/UserDetailss';
import RegisterForm from './components/RegisterForm';
import AddUserForm from './components/AddUserForm'

function App() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  const handleAddClick = () => {
    setShowAddForm(true);
    setShowUpdateForm(false);
  };

  const handleUpdateClick = () => {
    setShowUpdateForm(true);
    setShowAddForm(false);
  };

  return (
    <Router>
      <div>
        <header>
          <Header />
          <nav>
            <ul>
              <li><a href="/home">Home</a></li>
              <li><a href="/search">Search Event</a></li>
              <li className="Logo"><a href="/home">BG</a></li>
              <li><a href="/manage">Manage </a></li>
              <li><a href="/login">Login</a></li>
            </ul>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/manage" element={
              <PrivateRoute>
                <div>
                  <h2>Manage Users</h2>
                  <div className="form-toggle-buttons">
                    <button onClick={handleAddClick}>Add User</button>
                    <button onClick={handleUpdateClick}>Manage User</button>
                  </div>
                  {showAddForm && (
                    <div className="form-container">
                      <AddUserForm />
                    </div>
                  )}
                  {showUpdateForm && (
                    <div className="form-container">
                      <Manageuser />
                    </div>
                  )}
                  
                </div>
              </PrivateRoute>
            } />
            
            <Route path="/home" element={
            <div>
              <h2>Welcome</h2>
              <p>
                Here you can check upcoming events in your selected city - concerts, festivals, sports, and more.<br />
                Choose a city and discover what's happening around you.<br />
                You can also see the weather forecast to plan your day with ease.<br />
                Start by selecting a city and enjoy the best your area has to offer!
              </p>
            </div>
          } />
            
            <Route path="/search" element={
              <div>
                <h2>Search Page</h2>
                <SearchEventMain />
              </div>
            } />
            
            <Route path="/login" element={<LoginForm />} />

          <Route path="/register" element={<RegisterForm />} />

            
            <Route path="/movie/:movieName" element={<MovieDetailss />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;