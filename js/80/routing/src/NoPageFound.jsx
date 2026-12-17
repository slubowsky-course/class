import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'

export default function NoPageFound() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate('/', {replace: true});
    }, 5000);
  });

  return (
    <>
      <h1>This is not the page you are looking for...</h1>
      <h2>404 - No Page Found</h2>
      <Link to="/">return to home page</Link>
    </>
  )
}
