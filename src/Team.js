import React from 'react';
import Membercard from './Membercard';
import logo from './logo.jpg';
const teamMembers = [
  {
    name: 'Amina Yusuf',
    role: 'Frontend Developer',
    photo: {logo},
    bio: 'Passionate about UI/UX and React.'
  },
  {
    name: 'Samuel Tekle',
    role: 'Backend Developer',
    photo: {logo},
    bio: 'Loves working with Node.js and databases.'
  },
  {
    name: 'Intisar Sadam',
    role: 'Full Stack Developer',
    photo: {logo},
    bio: 'Loves connection'
  },
  
];

const Team = () => (
  <div className="team">
    {teamMembers.map((member, index) => (
      <Membercard
        key={index}
        name={member.name}
        role={member.role}
        photo={member.photo}
        bio={member.bio}
      />
    ))}
  </div>
);

export default Team;