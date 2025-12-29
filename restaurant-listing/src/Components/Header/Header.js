import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    
     <Navbar bg="dark" variant='dark'>
        <Container>
          <Navbar.Brand href="/" className='fs-4 '>
           <i class="fa-sharp fa-solid fa-utensils fa-flip me-3"></i>
            
            Dejà vu Cafes
          </Navbar.Brand>
        </Container>
      </Navbar>
  )
}

export default Header