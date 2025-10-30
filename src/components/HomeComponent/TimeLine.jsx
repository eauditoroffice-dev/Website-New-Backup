import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
// import {  imgUrl } from '../../Global/GlobalVariable';

var img1 = '/static/media/hs_c5_1.svg';
var img2 = '/static/media/hs_c5_2.svg';

function TimeLine() {
	return (
		<div className='mt-lg-5'>
			<Container>
				<Row className=' w-100 px-lg-5 mx-0 justify-content-center px-3'>
					<Col sm={12} md={12} lg={5} className='ms-lg-5  p-0'>
						<img
							loading='lazy'
							className='img-fluid'
							src={img1}
							alt='track company registration'
							height='450'
							width='360'
							title='track company registration'></img>
					</Col>
					<Col sm={11} lg={5} md={10} className='p-0 mt-lg-5'>
						<div className='text-start ms-4 mt-4 p-0'>
							<p className='c5_c2_p1'>
								Get your progress <br /> updates wherever you go
							</p>
							<p className='c5_c2_p2 my-4'>
								We provide updates to your smart phone via SMS, Email and push
								notification to make you stay updated all the time. We take care
								of things completely as you can relax.{' '}
							</p>
							<div className='d-flex align-items-center mt-lg-4'>
								<img
									loading='lazy'
									src={img2}
									alt='tick'
									width='42'
									height='42'
									title='tick'
								/>
								<p className='c5_c2_p3 mt-3 ms-3 ms-lg-4'>Raise the ticket</p>
							</div>
							<div className='d-flex align-items-center mt-lg-4'>
								<img
									loading='lazy'
									src={img2}
									alt='tick'
									width='42'
									height='42'
									title='tick'
								/>
								<p className='c5_c2_p3 mt-3 ms-3  ms-lg-4'>
									Get Push Notifications and Email Updates
								</p>
							</div>
							<div className='d-flex align-items-center mt-lg-4'>
								<img
									loading='lazy'
									src={img2}
									alt='tick'
									width='42'
									height='42'
									title='tick'
								/>
								<p className='c5_c2_p3 mt-3 ms-3  ms-lg-4'>
									Track the progress in your mobile devices
								</p>
							</div>
							<div className='d-flex align-items-center mt-lg-4'>
								<img
									loading='lazy'
									src={img2}
									alt='tick'
									width='42'
									height='42'
									title='tick'
								/>
								<p className='c5_c2_p3 mt-3 ms-3 align-items-center  ms-lg-4'>
									Know the progress and deliverables across different devices
								</p>
							</div>
						</div>
					</Col>
				</Row>
			</Container>
		</div>
	);
}

export default TimeLine;
