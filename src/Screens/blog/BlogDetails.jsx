import React, { useState, useEffect } from 'react';
import { Row, Col, Accordion } from 'react-bootstrap';
import { blogContent, previousNext, relatedBlog } from '../../axios/axios';
import { useParams } from 'react-router-dom';
import RelatedBlog from '../../components/BlogComponent/RelatedBlog.jsx';
import { baseVar } from '../../Global/GlobalVariable';
import { Helmet } from 'react-helmet';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import {
	FacebookShareButton,
	LinkedinShareButton,
	TwitterShareButton,
	WhatsappShareButton,
} from 'react-share';
import SideMenu from '../../components/BlogComponent/SideMenu.jsx';
import { RiWhatsappFill } from 'react-icons/ri';
import './blog.css';
import { imgUrl } from '../../Global/GlobalVariable';

var logo = '/static/media/main_logo.svg';
var icon1 = '/static/media/linkedin_b.png';
var icon2 = '/static/media/facebook_b.png';
var icon3 = '/static/media/twitter_b.png';


function BlogDetails() {
	const [data, setData] = useState();
	const [relatedData, setRelatedData] = useState();
	const [count, setCount] = useState(1);
	const [preNex, setPreNex] = useState('');

	const id = useParams();

	var FullUrl = window.location.href;

	var urlEndPoint = window.location.href.split('/');

	var idParams = urlEndPoint[urlEndPoint.length - 1];

	const url = 'http://www.eauditoroffice.com/blog/' + idParams;

	localStorage.removeItem('Category_value');
	localStorage.removeItem('Category_id');

	// blog Schema start

	const context = 'https://schema.org';
	const type = 'BlogPosting';
	const mainEntityOfPage = {
		'@type': 'WebPage',
		'@id': window.location.href,
	};
	const headline = data?.blogImageTitleTag;
	const description = data?.Description;
	const image = data?.liveimageurl;
	const author = {
		'@type': 'Organization',
		name: 'eAuditor Office',
	};
	const publisher = {
		'@type': 'Organization',
		logo: {
			'@type': 'ImageObject',
			url: baseVar + logo,
		},
	};

	const datePublished = data?.created_at;

	const dateModified = data?.updated_at;

	// blog Schema end

	// const id = useParams();

	const blogContentRes = async () => {
		await blogContent(id).then((res) => setData(res?.data));
		await relatedBlog(id, count).then((res) => {
			setRelatedData(res?.data);
		});
		await previousNext(id).then((res) => setPreNex(res.data));
	};
	const countFn = async () => {
		setCount(count + 1);
	};

	useEffect(() => {
		relatedBlog(id, count).then((res) => {
			setRelatedData(res?.data);
		});
	}, [count]);

	useEffect(() => {
		blogContentRes();
	}, []);

	// faq in meta

	var faqMeta =
		data?.faqs_details_active.length !== 0 &&
		data?.faqs_details_active?.map((res, i) => {
			JSON.stringify({
				'@type': 'Question',
				name: res.faqs_question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: res.faqs_answer,
				},
			});
		});

	return (
		<div>
			<Helmet>
				<script type='application/ld+json'>
					{JSON.stringify({
						'@context': context,
						'@type': type,
						mainEntityOfPage,
						headline,
						description,
						image,
						author,
						publisher,
						datePublished,
						dateModified,
					})}
				</script>
			</Helmet>
			{data && (
				<>
					{' '}
					<Helmet>
						<script type='application/ld+json'>
							{JSON.stringify({
								'@context': 'https://schema.org',
								'@type': 'BreadcrumbList',
								itemListElement: [
									{
										'@type': 'ListItem',
										position: 1,
										name: 'Home',
										item: 'https://www.eauditoroffice.com/',
									},
									{
										'@type': 'ListItem',
										position: 2,
										name: 'Blog',
										item: 'https://www.eauditoroffice.com/blog/',
									},
									{
										'@type': 'ListItem',
										position: 3,
										name: data?.blog_title,
									},
								],
							})}
						</script>
					</Helmet>
					<Helmet>
						<script type='application/ld+json'>
							{JSON.stringify({
								'@context': 'https://schema.org',
								'@type': 'FAQPage',
								mainEntity: [
									data?.faqs_details_active?.map((res, i) => {
										return {
											'@type': 'Question',
											name: res.faqs_question,
											acceptedAnswer: {
												'@type': 'Answer',
												text: res.faqs_answer,
											},
										};
									}),
								],
							})}
						</script>
					</Helmet>
					<Helmet>
						<script type='application/ld+json'>
							{JSON.stringify({
								'@context': 'https://schema.org/',
								'@type': 'Blog',
								'@id': 'https://www.eauditoroffice.com/blog/',
								mainEntityOfPage: 'https://www.eauditoroffice.com/blog/',
								name: 'eAuditor Office Blogs',
								description:
									'Get the latest blogs related to startups, budgeting, registrations, tax filing and returns, compliance, and other related legal topics.',
								publisher: {
									'@type': 'Organization',
									'@id': '',
									name: 'eAuditor Office',
									logo: {
										'@type': 'ImageObject',
										'@id':
											'https://admin.eauditoroffice.com/public/assets/images/e-auditor-logo.png',
										url: 'https://admin.eauditoroffice.com/public/assets/images/e-auditor-logo.png',
										width: '250',
										height: '100',
									},
								},
								blogPost: [
									{
										'@type': 'BlogPosting',
										'@id': FullUrl + '#BlogPosting',
										mainEntityOfPage: FullUrl,
										headline: data?.blog_title,
										name: data?.blog_title,
										description: data?.Description,
										datePublished: data?.created_at_formated,
										dateModified: data?.updated_at_formated,
										author: {
											url: 'https://admin.eauditoroffice.com/public/assets/images/e-auditor-logo.png',
											'@type': 'Person',
											'@id': 'https://www.eauditoroffice.com/#Person',
											name: 'eAuditor Office',
										},
										image: {
											'@type': 'ImageObject',
											'@id': data?.liveimageurl,
											url: data?.liveimageurl,
											height: '630',
											width: '1200',
										},
										url: FullUrl,
										keywords: [
											data?.seo_details_active !== null
												? data?.seo_details_active.keywords
												: '',
										],
									},
								],
							})}
						</script>
					</Helmet>
				</>
			)}

			<div>
				{data && (
					<div className='fade_in container mt-md-4 pt-md-1 pt-0 mt-0 px-0'>
						{/* first section */}
						<div className='mt-md-5 pt-lg-5 mt-5 pt-3 px-3'>
							<div class='breadcrumbs py-md-4 pt-4'>
								<nav class='dark_background'>
									<ol>
										<li>
											<a className='bd_pageName' href={baseVar}>
												Home
											</a>
										</li>
										<li>
											<a className='bd_pageName' href={baseVar + '/blog'}>
												Blog
											</a>
										</li>
										<li className='bd_breadCrumb_mainHead text-start'>
											{data.blog_title}
										</li>
									</ol>
								</nav>
							</div>

							<img
								className='bd_mainImg_sam mt-lg-5 mt-4'
								src={data.liveimageurl}
								alt={data.blogImageAltTag}
								width='261'
								height='231'
								title={data.blogImageTitleTag}
							/>
							<Row className='justify-content-between w-100 mt-lg-5 mt-4'>
								<Col className=' pe-0 mb-3' lg={8}>
									<div className='col-md-12'>
										<div className='text-start mt-md-3 mt-2 '>
											<p className='bd_date_n_timeOut d-none d-md-block'>
												{data.datetime} | 5 Min Read
											</p>
											<Col md={8}>
												<h1 className='bd_post_mainHead my-lg-4 my-3'>
													{data.blog_title}
												</h1>
											</Col>

											{/* <p className="B_recent_details_desc mt-md-4 long-text">
                    {data.Description}
                  </p> */}
											<div className='d-flex mt-lg-4 justify-content-between mt-3'>
												<div className='d-flex'>
													<div className='db_firstLetter'>
														<p className='mx-2 '>{data.author.charAt(0)}</p>
													</div>
													<div className='ms-3 ms-lg-3'>
														<p className='bd_date_n_timeOut mb-1'>
															{data.author}
														</p>
														<p className='bd_date_n_timeOut mb-0'>Sr Auditor</p>
													</div>
												</div>

												<div className='d-block d-md-none'>
													<p className='bd_date_n_timeOut mb-0'>
														{data.datetime} <br></br> 5 Min Read
													</p>
												</div>
											</div>
										</div>
										{data.liveimageurl && (
											<div
												className='tabContent mt-lg-5 mt-md-4 mt-3  px-md-0'
												dangerouslySetInnerHTML={{ __html: data.content }}
											/>
										)}
										{data?.faqs_details_active.length !== 0 && (
											<div id='faq'>
												<p className='sc_tab_head text-start my-4 '>FAQs</p>
												{data?.faqs_details_active?.map((res, i) => {
													return (
														<Accordion key={i}>
															<Accordion.Item
																className='mt-3  border-0'
																eventKey='0'>
																<Accordion.Header
																	style={{ background: ' #e7f5f4' }}>
																	Q : {res.faqs_question}
																</Accordion.Header>
																<Accordion.Body className='text-start'>
																	{res.faqs_answer}
																</Accordion.Body>
															</Accordion.Item>
														</Accordion>
													);
												})}
											</div>
										)}
									</div>
								</Col>
								<div className='col-lg-4  justify-content-end d-none d-md-block'>
									<SideMenu />
								</div>
							</Row>

							<div className='mb-4 mb-lg-0 '>
								<p className='B_recent_details_data text-start  mt-3 '>
									Share blogs
								</p>
								{id && (
									<div className='text-start  mt-3 '>
										<LinkedinShareButton url={url}>
											<img className='me-3' src={icon1} alt='linked_in' />
										</LinkedinShareButton>
										<FacebookShareButton url={url}>
											<img className='me-3' src={icon2} alt='facebook' />
										</FacebookShareButton>
										<TwitterShareButton url={url}>
											<img className='me-3' src={icon3} alt='twitter' title='twitter' />
										</TwitterShareButton>
										<WhatsappShareButton url={url}>
											<RiWhatsappFill
												style={{ fontSize: '22px', color: '#434497' }}
											/>
										</WhatsappShareButton>
									</div>
								)}
							</div>
							<div className='row justify-content-between'>
								{preNex?.previous?.blog_title === undefined ? (
									''
								) : (
									<a
										className='my-4 my-lg-5 col-lg-4 col-6 text-decoration-none'
										href={baseVar + '/blog/' + preNex?.previous?.blog_url}
										alt={preNex?.previous?.blog_url}>
										<p className='B_recent_details_data text-start  mt-3 d-flex align-items-center'>
											<IoIosArrowBack className='me-2' /> Previous Post
										</p>
										<div className='d-md-block d-none'>
											<div className='d-flex align-items-center my-3 '>
												<img
													className='preNex'
													src={preNex?.previous?.livethumbimageurl}
													alt={preNex?.previous?.blogImageAltTag}
													title={preNex?.previous?.blogImageTitleTag}
												/>

												<p className='B_recent_details_desc text-start ms-4'>
													{preNex?.previous?.blog_title}
												</p>
											</div>
										</div>
									</a>
								)}

								{preNex?.next?.blog_title === undefined ? (
									''
								) : (
									<a
										className='my-4 my-lg-5 col-lg-4 col-6 text-decoration-none'
										href={baseVar + '/blog/' + preNex?.next?.blog_url}
										alt={preNex?.next?.blog_url}>
										<p className='B_recent_details_data text-end d-flex justify-content-end  mt-3 align-items-center '>
											Next Post <IoIosArrowForward className='ms-2' />
										</p>
										<div className='d-md-block d-none '>
											<div className='d-flex align-items-center my-3 text-end d-flex justify-content-end'>
												<p className='B_recent_details_desc text-end ms-4 me-4'>
													{preNex?.next?.blog_title}
												</p>
												<img
													className='preNex'
													src={preNex?.next?.livethumbimageurl}
													alt={preNex?.next?.blogImageAltTag}
													title={preNex?.next?.blogImageTitleTag}
												/>
											</div>
										</div>
									</a>
								)}
							</div>
						</div>
					</div>
				)}
				{relatedData && (
					<RelatedBlog data={relatedData} countFn={countFn} count={count} />
				)}
				<div className='col-lg-4 d-md-none d-block mx-3 mt-4  justify-content-end'>
					<SideMenu />
				</div>
			</div>
		</div>
	);
}

export default BlogDetails;
