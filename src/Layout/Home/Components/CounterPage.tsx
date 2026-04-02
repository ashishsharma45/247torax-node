import React, { memo } from 'react';
import Image from 'next/image';
import { Col, Container, Row } from 'react-bootstrap';

const counterImage = '/assets/img/calling-friend.webp';
const CounterPage = () => {
  return (
    <div className="counter-wrap">
      <div className="counter-bg">
        <Image
          quality={75}
          src={counterImage}
          width={1000}
          height={1000}
          alt="Discover the Best Call Girls in India Today"
        />
      </div>
      <Container>
        <Row>
          <Col sm={4} xs md={4}>
            <div className="counter-box">
              <p>
                1000+ <span>Happy Client</span>
              </p>
            </div>
          </Col>
          <Col sm={4} xs md={4}>
            <div className="counter-box">
              <p>
                100+ <span> City Listing</span>
              </p>
            </div>
          </Col>
          <Col sm={4} xs md={4}>
            <div className="counter-box">
              <p>
                700+ <span> Done Project</span>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default memo(CounterPage);
