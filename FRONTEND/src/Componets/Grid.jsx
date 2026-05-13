import React from "react"
import styled from "styled-components"
import Card from "./Card"

const Gridcontainer=styled.div`
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 10px;
    padding: 20px;
    row-gap: 20px;
    @media screen and (max-width:400px){
        grid-template-columns: repeat(2,1fr);

    }
    `
    const Grid = () =>{
        return (
  

<Gridcontainer>
<Card/>
<Card/>
<Card/>
<Card/>
<Card/>
<Card/>

</Gridcontainer>
    
        )
    }
       export default Grid 
    
