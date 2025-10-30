import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { baseVar } from '../../Global/GlobalVariable';
import './about.css';
import { Helmet } from 'react-helmet';
import { imgUrl } from '../../Global/GlobalVariable';

var img1 = imgUrl + '/public/ui/abt_img.png';

function AboutUs() {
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
			<div className='container mt-lg-5 pt-5 px-3	'>
				<div class='breadcrumbs py-md-4 pt-4'>
					<nav class='dark_background'>
						<ol>
							<li>
								<a className='bd_pageName' href={baseVar}>
									Home
								</a>
							</li>
							<li className='bd_breadCrumb_mainHead text-start'>About Us</li>
						</ol>
					</nav>
				</div>
				<p className='privacy_policy_mainHeading text-start py-md-4'>
					About Us
				</p>

				<div className='container p-5 pt-0 pt-lg-5 bg-white  abt_main_container'>
					<Row className=''>
						<Col xs={12} lg={5} className='px-md-5'>
							<img
								className='w-100'
								src={img1}
								alt="India's Largest Business Registration Service Provider"
								title="India's Largest Business Registration Service Provider"
							/>
						</Col>
						<Col xs={12} lg={7}>
							<h1 className='privacy_policy_mainHeading text-start py-md-4'>
								India's Largest<br></br> Business Registration Service Provider
							</h1>{' '}
							<p className='text-start abt_para'>
								eAuditor Office is a well-known name in the field of business
								legal and accounting services. We have the best business
								friendly professionals, highly qualified personals , Including
								chartered Accountants. eAuditor Office is a well-known name in
								the field of business legal and accounting services. We have the
								best business friendly professionals, highly qualified personals
								, Including chartered Accountants.
							</p>
							<p className='text-start mt-3 abt_para'>
								eAuditor Office is a well-known name in the field of business
								legal and accounting services. We have the best business
								friendly professionals, highly qualified personals , Including
								chartered Accountants. eAuditor Office is a well-known name in
								the field of business legal and accounting services. We have the
								best business friendly professionals, highly qualified personals
								, Including chartered Accountants.
							</p>
							<Row>
								<Col className='text-start'>
									<h2 className='sc_tab_head mt-3 pt-3 mt-lg-5 pt-lg-5'>
										Karthick Subramaniam
									</h2>
									<p className='abt_designation'>
										{' '}
										Director of Operations<br></br> karthicks@eauditoroffice.com
									</p>
								</Col>
								<Col className='text-start'>
									<h2 className='sc_tab_head mt-3 pt-3 mt-lg-5 pt-lg-5'>
										Sathish Ramalingam
									</h2>
									<p className='abt_designation'>
										{' '}
										CEO <br></br> sathish@eauditoroffice.com
									</p>
								</Col>
							</Row>
						</Col>
					</Row>
				</div>
			</div>
		</>
	);
}

export default AboutUs;
