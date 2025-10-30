import React, { useEffect, useState } from 'react';
import { serviceList } from '../../axios/axios';
import { Container, Row, Col } from 'react-bootstrap';
import { baseVar } from '../../Global/GlobalVariable';
import './sitemap.css';
import { Helmet } from 'react-helmet';

function Sitemap() {
	const [dataList, setDataList] = useState([]);
	const oldData = () => {
		setTimeout(data, 5000);
	};

	const data = async (sitemapVal) => {
		await serviceList().then((res) => {
			sitemapVal = res?.data;
			setDataList(res?.data);
		});
	};
	useEffect(() => {
		data();
		oldData();
	}, []);

	return (
		<div>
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
			<p className=' c1_c1_h1 mb-4 mt-lg-5 mt-3 pt-5'>
				<Container>
					<ul className=' text-start mt-3'>
						<div class='breadcrumbs py-md-4 pt-4'>
							<nav class='dark_background'>
								<ol>
									<li>
										<a className='bd_pageName' href={baseVar}>
											Home
										</a>
									</li>
									<li className='bd_breadCrumb_mainHead text-start'>Sitemap</li>
								</ol>
							</nav>
						</div>
						<h1 className='mt-4 sm_main_head text-start '>Services</h1>
						<Row>
							{dataList?.map((res, i) => {
								return (
									<Col key={i} lg={4} md={6}>
										<h2 className='mt-md-4 mt-3 sm_service_head'>
											{res.service_head_name}
										</h2>
										{res.service_list_group.map((res, i) => {
											return (
												<div key={i}>
													{res.submenu.map((res) => {
														return (
															<p className='popup-uls ps-3'>
																<a
																	title='mobile'
																	className=' text-dark text_hover '
																	href={baseVar + '/' + res.service_url}>
																	{res.service_name}
																</a>
															</p>
														);
													})}
												</div>
											);
										})}
									</Col>
								);
							})}
						</Row>
					</ul>
				</Container>
			</p>
		</div>
	);
}

export default Sitemap;
