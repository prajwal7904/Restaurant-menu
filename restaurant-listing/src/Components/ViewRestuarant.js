import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { base_url } from '../baseUrl';
import axios from 'axios';
import { Col, Image, ListGroup, Row } from 'react-bootstrap';
import RestOp from '../RestOp';
import Restreview from '../Restreview';


function ViewRestuarant() {

    const [restuarantDetails,setRestuarantDetails]= useState({})
    const {id}=useParams()
    console.log(id);

    const fetchData = async()=>{
        const { data } = await axios.get(`${base_url}/restaurants/${id}`);
        setRestuarantDetails(data)
            
    }
    // console.log(restuarantDetails);
    
    useEffect(()=>{
        fetchData()
    },[])
    

  return (
    <>
    
        <Row className='p-5'>
            <Col sm={12} md={3}>
            {/* {image} */}
            <Image className='ms-3'  src={`${restuarantDetails?.photograph}`} alt='restuarant' style={{ height: '450px', width: '475px' }}  fluid/>
            </Col>
            <Col md={1}></Col>
            <Col md={8}>
            <h2>{restuarantDetails?.name}</h2>
            <h6>{restuarantDetails?.neighborhood}</h6>
            <ListGroup className='mt-5'>
                <ListGroup.Item>
                    <h5>Cusine:{restuarantDetails?.cuisine_type}</h5>
                </ListGroup.Item>
                <ListGroup.Item>
                    <RestOp op={restuarantDetails?.operating_hours}></RestOp>
                </ListGroup.Item>
                <ListGroup.Item>
                    <Restreview reviews={restuarantDetails?.reviews}></Restreview>
                </ListGroup.Item>
                
            </ListGroup>
            </Col>

        </Row>
    </>
  )
}

export default ViewRestuarant