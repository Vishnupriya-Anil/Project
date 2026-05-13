import React from 'react'
import styled from 'styled-components'
const Container=styled.div`
    background-color:aliceblue ;
    max-width: 700px;
    background-color: green;
`

const Text=styled.h1`
    color: red;
    font-size: 20px;
`

const Para=styled.p`
    color: red;
    
`

const Button=styled.button`
    background-color:beige;
    color: black;
`


const Card = () => {
  return (
    <Container>
<Text>CARD</Text>
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab nobis molestias asperiores perspiciatis a maiores vitae, numquam porro rerum quas dolorem,
     rem modi explicabo! Explicabo, quae! Minima quaerat error vel.</p>
<Button>Click</Button>
    </Container>
  )
}

export default Card
