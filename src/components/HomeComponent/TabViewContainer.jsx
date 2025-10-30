import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { baseVar, imgUrl } from '../../Global/GlobalVariable';

var img1 = '/static/media/Hs_c3_1.svg';
var img4 = '/static/media/Hs_c4_1.svg';
var img5 = '/static/media/hs_c4_3.png';
var right_arrow = '/static/media/rightArrow.png';

function TabViewContainer() {
	return (
		<>
			<div className='c3_m1'>
				<Row className='C3_r1 px-3'>
					<Col className='c3_section mx-md-5 mx-lg-0'>
						<div className='c3_c1 d-lg-flex d-flex-none justify-content-center align-items-xl-center'>
							<div className=' mx-4 '>
								<img
									loading='lazy'
									className='img-fluid '
									src={img4}
									alt='confidential doumcents'
									width='366'
									height='366'
									title='confidential doumcents'></img>
							</div>

							<div className='c3_p mt-md-4 mt-lg-0 col-md-7 mt-5 ps-4 ps-md-0 mx-auto'>
								<p className='c3_p1'>
									Your confidential <br /> documents are safe <br /> with us
								</p>
								<p className='c3_p2 mt-3' xs={4}>
									All your confidential documents, personal information is safe
									with us as per our company’s policy. Your information is not
									accessed by any third party.
								</p>
								<div className='mt-4'>
									<img
										loading='lazy'
										src={right_arrow}
										alt='icon'
										width='47'
										height='8'
										title='icon'></img>
									<a
										title='privacy-policy'
										className='mx-3'
										style={{ color: ' #585858' }}
										href={baseVar + '/privacy-policy'}>
										Read our Data Privacy Policy
									</a>
								</div>
							</div>
						</div>
					</Col>
				</Row>
			</div>
			<div className='c3_m1 mt-0'>
				<Row className='C3_r1 px-3  '>
					<Col className='c3_c2_section mx-md-5 ps-lg-5 pe-lg-0  mx-lg-0'>
						<div className='c3_c1 d-lg-flex d-flex-none d-none d-lg-block justify-content-between'>
							<div className='c3_p mt-4'>
								<p className='c3_p1'>
									Transparent, Minimal communication, on-time delivery{' '}
								</p>
								<p className='c3_p2 mt-3' xs={4}>
									All your confidential documents, personal information is safe
									with us as per our company’s policy. Your information is not
									accessed by any third party.
								</p>
								<div className='mt-4'>
									<img
										loading='lazy'
										src={right_arrow}
										alt='icon'
										width='47'
										height='8'
										title='icon'></img>
									<a
										title='privacy-policy'
										className='mx-3'
										style={{ color: ' #585858' }}
										href={baseVar + '/privacy-policy'}>
										Read our Data Privacy Policy
									</a>
								</div>
							</div>
							<div
								className=' mx-4 justify-content-end d-contents'
								style={{ display: 'contents' }}>
								<img
									loading='lazy'
									className=' img-fluid custom_tvc_img'
									src={img5}
									alt='on-time delivery'
									width='366'
									height='337'
									title='on-time delivery'
									style={{
										boxShadow: '0px 6.28326px 84.824px rgb(0 0 0 / 8%)',
										borderRadius: '41px',
									}}></img>
							</div>
						</div>
						<div className='c3_c1 d-lg-flex d-flex-none d-block d-lg-none '>
							<div className=' '>
								<img
									loading='lazy'
									className=' img-fluid '
									src={img5}
									alt='on-time delivery'
									width='366'
									height='337'
									title='on-time delivery'
									style={{
										boxShadow: '0px 6.28326px 84.824px rgb(0 0 0 / 8%)',
										borderRadius: '41px',
									}}></img>
							</div>
							<div className='c3_p mt-4'>
								<p className='c3_p1 text-start'>
									Transparent, Minimal communication, on-time delivery
								</p>
								<p className='c3_p2 mt-3' xs={4}>
									All your confidential documents, personal information is safe
									with us as per our company’s policy. Your information is not
									accessed by any third party.
								</p>
								<div className='mt-4'>
									<img
										loading='lazy'
										src={right_arrow}
										alt='icon'
										width='47'
										height='8'
										title='icon'></img>
									<a
										title='privacy-policy'
										className='mx-3'
										style={{ color: ' #585858' }}
										href={baseVar + '/privacy-policy'}>
										Read our Data Privacy Policy
									</a>
								</div>
							</div>
						</div>
					</Col>
				</Row>
			</div>
		</>
	);
}

export default TabViewContainer;
