import React from 'react';
import './App.css';
import logo from './logo.jpg';
const Membercard = ({ name, role, photo, bio }) => (
  <div className="member-card">
  <img src={logo} className="member-card img" alt="member" />
    <h2>{name}</h2>
    <h4>{role}</h4>
    <p>{bio}</p>
  </div>
);

export default Membercard;