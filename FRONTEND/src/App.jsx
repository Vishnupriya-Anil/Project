import React from 'react'
import NavBar from './Componets/NavBar'
import Card from './Componets/Card'
import Grid from './Componets/Grid'
import GetBlog from './Componets/Blogs/GetBlog'
import Counter from './Componets/Blogs/Counter'

const App = () => {
  return (
    <div>
      {/* <NavBar/>
      <Card/>
      <Grid/> */}
      <GetBlog/>
      <Counter/>
    </div>
  )
}

export default App
