import axios from 'axios'
import React, { useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import RestuarantCard from '../RestuarantCard'
import { restuarantlistaction } from '../../Action/allrestuarantAction'
import { useDispatch, useSelector } from 'react-redux'

function Allrestuarants() {
  const dispatch = useDispatch();

  const { allrestuarants } = useSelector((state) => state.allrestuarants);

  console.log(allrestuarants);

  useEffect(() => {
    dispatch(restuarantlistaction());
  }, []);

  return (
    <Row>
      {
        allrestuarants?.map(item => (
          <Col sm={12} md={6} lg={4} xl={3} key={item.id}>
            <RestuarantCard restuarant={item} />
          </Col>
        ))
      }
    </Row>
  );
}

export default Allrestuarants;
