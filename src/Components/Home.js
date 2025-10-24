import React from 'react'
import {Link} from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Home daa</h1>
      {/* <Link to='/about'>Navigate to About</Link> */}
    <a href='/about'>about</a>
    </div>
  )
}

export default Home
