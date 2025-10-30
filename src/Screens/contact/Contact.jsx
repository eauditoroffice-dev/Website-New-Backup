import React, { useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import FromVal from '../../components/ContactComponent/FromVal.jsx';
import { baseVar } from '../../Global/GlobalVariable';
import './contact.css';
import { Helmet } from 'react-helmet';
import { imgUrl } from '../../Global/GlobalVariable';

var location = imgUrl + '/public/ui/cs_location_1.png';
var mail = imgUrl + '/public/ui/Icon_Mail.svg';
var mobile = imgUrl + '/public/ui/Icon_Mobile.svg';
var icon_location = imgUrl + '/public/ui/Icon_Location.svg';

function Contact() {
	const [headoffice, setHeadOffice] = useState(true);

	const karnataka = () => {
		setHeadOffice(false);
	};

	const coimbatore = () => {
		setHeadOffice(true);
	};
	return (
		<>
			<Helmet>
				<script type='application/ld+json' defer>
					{JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'Organization',
						name: 'eAuditor Office',
						url: 'https://www.eauditoroffice.com/',
						logo: 'https://www.eauditoroffice.com/assets/images/e-auditor-logo.png',
						contactPoint: {
							'@type': 'ContactPoint',
							telephone: '+91 96297 34296',
							contactType: 'customer service',
							contactOption: 'TollFree',
							areaServed: 'IN',
							availableLanguage: ['en', 'Hindi'],
						},
						sameAs: [
							'https://www.facebook.com/eauditoroffice',
							'https://twitter.com/eauditoroffice/',
							'https://www.instagram.com/eauditoroffice/',
							'https://www.youtube.com/c/eAuditorOfficePrivateLimited',
							'https://www.linkedin.com/company/e-auditor-office',
						],
					})}
				</script>
			</Helmet>{' '}
			<div className='fade_in container pt-4 mt-4'>
				<div className='text-dark m-lg-3 m-3 '>
					<div className='my-lg-5 my-md-4 my-2 text-start'>
						<div class='breadcrumbs py-md-4 pt-4'>
							<nav class='dark_background'>
								<ol>
									<li>
										<a className='bd_pageName' href={baseVar} title='Home'>
											Home
										</a>
									</li>
									<li className='bd_breadCrumb_mainHead text-start'>
										Contact Us
									</li>
								</ol>
							</nav>
						</div>

						<div>
							<h1 className=' c1_c1_h1 mb-4 mb-lg-5 mt-4'>
								Get In Touch For Business Registration, GST, & Income Tax
								Services
							</h1>
						</div>
						<div className='mt-3  bg-white c1_c1_div2'>
							<Row className='pt-lg-5 pt-md-4 pt-4 px-2 justify-content-between'>
								<Col sm={10} lg={5} className='ps-md-5 px-4  me-lg-3 pe-lg-5'>
									{/* from */}
									<FromVal />
								</Col>
								<Col sm={10} lg={6} className='ms-lg-5 px-lg-5 ms-3'>
									<div className=' me-lg-5'>
										<p className='c1_c1_p1'>Contact Information</p>
										<div className='d-flex mt-4 align-items-center '>
											<img src={mobile} alt='icon' title='icon'></img>
											<p className='c1_c1_p2 m-0 ps-2 d-flex ms-lg-2'>
												<a
													title='mobile'
													href='tel:+919629734296'
													className='text-decoration-none text-dark'>
													+91 96297 34296
												</a>
												,
												<a
													title='mobile'
													className='text-decoration-none text-dark ms-2'
													href='tel:+919994115829'>
													+91 99941 15829
												</a>
											</p>
										</div>
										<div className='d-flex mt-4 align-items-center '>
											<img alt='icon' title='icon' src={mail}></img>
											<p className='c1_c1_p2 m-0 ps-2 ms-lg-2'>
												<a
													title='info@eauditoroffice.com'
													href='mailto:info@eauditoroffice.com'
													className='text-decoration-none text-dark'>
													info@eauditoroffice.com
												</a>
											</p>
										</div>
										<p className='c1_c1_p1 mt-lg-4 mt-4'>Registered Office</p>
										<div className='d-flex mt-4 me-lg-5 align-items-start mb-4'>
											<img alt='icon' title='icon' src={icon_location}></img>
											<p className='c1_c1_p2 me-lg-5 w-75 m-0 ps-2 ms-lg-2'>
												46/3,1st Floor,Swarnambika Layout, Ramnagar, Coimbatore
												-641 009, Tamil Nadu, India
											</p>
										</div>
									</div>
								</Col>
							</Row>
						</div>
					</div>
					<Row className='mt-3 mt-lg-5 pt-lg-4'>
						<div>
							<p className='c1_c2_p1 text-start mb-lg-2 mb-0  mt-3'>
								Our Office Locations
							</p>
						</div>
						<Col lg={4} md={10}>
							<div className='text-start'>
								<div className='d-flex mt-4'>
									<img
										style={{ width: '14px', height: '20px' }}
										className='me-2'
										src={location}
										alt='location icon'
										title='location icon'></img>
									<div
										className='ms-lg-3'
										onClick={coimbatore}
										style={{ cursor: 'pointer' }}>
										<p className='c1_c1_p1'>Registered Office</p>
										<p className='c1_c1_p2 me-lg-5'>
											46/3,1st Floor,Swarnambika Layout, Ramnagar, Coimbatore
											-641 009, Tamil Nadu, India
										</p>
									</div>
								</div>
								<div
									className='d-flex mt-4'
									onClick={karnataka}
									style={{ cursor: 'pointer' }}>
									<img
										style={{ width: '14px', height: '20px' }}
										className='me-2'
										src={location}
										alt='location icon'
										title='location icon'></img>
									<div className='ms-lg-3'>
										<p className='c1_c1_p1'>Karnataka Office</p>
										<p className='c1_c1_p2 me-lg-5'>
											Level 8, Tower 1, Umiya Business Bay Cessna Business Park,
											Kadubeesanahalli, Marathahalli - Sarjapur Outer Ring Road,
											Bangalore - 560 037, Karnataka, India.
										</p>
									</div>
								</div>
							</div>
						</Col>
						<Col lg={8}>
							<div className='c1_c2_ifram_main w-100  h-100 mt-3'>
								<iframe
									src={
										headoffice
											? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.3139269926196!2d76.95669761488719!3d11.015056592159892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba858fe11c035f3%3A0x3d990c82c09f01eb!2se%20Auditor%20Office%2C%20Private%20Limited%20Company%20Registration%20Coimbatore%2C%20GST%20Registration%20Coimbatore%2C!5e0!3m2!1sen!2sin!4v1666181177913!5m2!1sen!2sin'
											: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5839595508314!2d77.69211531490525!3d12.93443999088026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13ac26f14df9%3A0x71d86d0f34c9c9ca!2sUmiya%20Business%20Bay!5e0!3m2!1sen!2sin!4v1666182595420!5m2!1sen!2sin'
									}
									width='100%'
									height='100%'
									style={{ border: '1px solid #D9D9D9' }}></iframe>
							</div>
						</Col>
					</Row>
				</div>
			</div>
		</>
	);
}

export default Contact;
