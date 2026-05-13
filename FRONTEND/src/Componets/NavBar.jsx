import React from 'react'
import styled from 'styled-components'

const Nav=styled.ul`
display:flex;
list-style-type: none;
gap: 30px;
justify-content: end;
background-color:palevioletred;
padding: 30px;

`

const NavBar = () => {
  return (
    <Nav>
      <li>Home </li>
       <li>About </li>
        <li>Contact </li>
    </Nav>
  )
}

export default NavBar
