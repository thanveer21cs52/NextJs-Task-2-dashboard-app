"use client"
import React from 'react'
import { useContext } from 'react';
import { UserContext } from './Usercontext';

function Userdatails() {
    const { userData } = useContext(UserContext);
  return (
    <div>{userData.length}</div>
  )
}

export default Userdatails