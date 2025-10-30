import React from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import { Row, Col } from 'react-bootstrap';
import { baseVar, imgUrl } from '../../Global/GlobalVariable';

var img1 = '/static/media/Hs_c3_1.svg';
var img2 = '/static/media/tab_container_img.svg';
var img3 = '/static/media/tab_container_img2.svg';
var gstImg1 = '/static/media/gst-registration.svg';
var gstImg2 = '/static/media/gst-return-filing.svg';
var gstImg3 = '/static/media/gst-modification.svg';
var rocImg1 = '/static/media/pvtLtd-roc.svg';
var rocImg2 = '/static/media/opc-roc.svg';
var rocImg3 = '/static/media/llc-roc.svg';

function TabSectionScroll() {
	return (
		<div className='mt-lg-5'>
			<h2 className='H_2 py-4 py-lg-0'>Popular Services</h2>
			<Tabs
				defaultActiveKey='home'
				transition={false}
				id='noanim-tab-example'
				className='mb-3 tab-section'
				// onSelect={handleSelect}
			>
				<Tab eventKey='home' title='Start Your Business' className=''>
					<div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex d-flex-none justify-content-center align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 align-items-center justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width_custom '
												src={img1}
												alt='Private Limited Company'
												width='339'
												height='262'
												title='Private Limited Company'></img>
										</div>
										<div className='c3_p mt-4 px-3 me-md-3 col-md-8 col-lg-6'>
											<p className='c3_p1 w-100'>Private Limited Company</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>Pan card</li>
													<li className='c3_p2 mt-3'>Aadhar card</li>

													<li className='c3_p2 mt-3'>
														Passport or Voter ID or Valid Driving License
													</li>
													<li className='c3_p2 mt-3'>
														Recent Bank statements (not older than 1 month)
													</li>
													<li className='c3_p2 mt-3'>Passport size photo</li>
												</ul>{' '}
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={
														baseVar +
														'/' +
														'private-limited-company-registration'
													}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch2'>
										Popular Services
									</div>
									<div className='c3_c1 d-md-flex d-flex-none justify-content-center align-items-center main_order'>
										<div className='c3_p mt-4 px-3 ps-lg-5 ps-sm-2 order_1 col-md-8 col-lg-6'>
											<p className='c3_p1 w-100'>
												{' '}
												Limited Liability Partnership (LLP)
											</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>Pan card</li>
													<li className='c3_p2 mt-3'>Aadhar card</li>

													<li className='c3_p2 mt-3'>
														Passport or Voter ID or Valid Driving License
													</li>
													<li className='c3_p2 mt-3'>
														Recent Bank statements (not older than 1 month)
													</li>
													<li className='c3_p2 mt-3'>Passport size photo</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={
														baseVar +
														'/' +
														'limited-liability-partnership-registration'
													}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
										<div className='C3_img align-items-center d-flex mx-4 order_0'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={img2}
												alt='Limited Liability Partnership (LLP)'
												width='266'
												height='159'
												title='Limited Liability Partnership (LLP)'></img>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex d-flex-none justify-content-center  align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={img3}
												alt='One Person Company Registration'
												width='260'
												height='202'
												title='One Person Company Registration'></img>
										</div>
										<div className='c3_p mt-4 px-3 col-lg-6 me-md-3 col-md-8'>
											<p className='c3_p1 w-100'> One Person Company</p>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>Pan card</li>
													<li className='c3_p2 mt-3'>Aadhar card</li>

													<li className='c3_p2 mt-3'>
														Passport or Voter ID or Valid Driving License
													</li>
													<li className='c3_p2 mt-3'>
														Recent Bank statements (not older than 1 month)
													</li>
													<li className='c3_p2 mt-3'>Passport size photo</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={
														baseVar + '/' + 'one-person-company-registration'
													}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
					</div>
				</Tab>
				<Tab eventKey='profile' title='GST' className=''>
					<div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex d-flex-none justify-content-center align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width  mt-5 mt-lg-0 px-3'
												src={gstImg1}
												alt='GST Registration'
												width='339'
												height='262'
												title='GST Registration'></img>
										</div>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 me-md-3'>
											<p className='c3_p1 w-100'>GST Registration</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>
														Certificate of Incorporation
													</li>
													<li className='c3_p2 mt-3'>AOA & MOA</li>
													<li className='c3_p2 mt-3'>
														Resolution signed by board members
													</li>
													<li className='c3_p2 mt-3'>Digital Signature</li>
													<li className='c3_p2 mt-3'>Director's Proof</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={baseVar + '/' + 'gst-registration'}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch2'>
										Popular Services
									</div>
									<div className='c3_c1 d-lg-flex d-flex-none justify-content-center align-items-center main_order '>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 ps-lg-5 ps-sm-2 order_1'>
											<p className='c3_p1 w-100'> GST Return Filing</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>
														Provide your Name, Email & Mobile No. and click Get
														Start Now
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert will call you and send you an email with
														list of required details/documents.
													</li>
													<li className='c3_p2 mt-3'>
														Kindly email the requested documents to us to start
														the Income tax return filing process.
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert Team will help you to complete all your
														compliances done.
													</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={baseVar + '/' + 'GST Annual Return'}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
										<div className='C3_img align-items-center d-flex mx-4 order_0 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={gstImg2}
												alt='GST Return Filing'
												width='266'
												height='159'
												title='GST Return Filing'></img>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex  d-flex-none justify-content-center align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={gstImg3}
												alt='GST Modification'
												width='260'
												height='202'
												title='GST Modification'></img>
										</div>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 me-md-3'>
											<p className='c3_p1 w-100'> GST Modification</p>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>
														Provide your Name, Email & Mobile No. and click Get
														Start Now
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert will call you and send you an email with
														list of required details/documents.
													</li>
													<li className='c3_p2 mt-3'>
														Kindly email the requested documents to us to start
														the GST Modification process.
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert Team will help you to complete all your
														compliances done.
													</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={baseVar + '/' + 'gst-modification'}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
					</div>
				</Tab>
				<Tab eventKey='contact' title='ROC Compliance' className=''>
					<div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex d-flex-none justify-content-center align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width '
												src={rocImg1}
												alt='Private limited Company RoC Compliance'
												width='339'
												height='262'
												title='Private limited Company RoC Compliance'></img>
										</div>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 me-md-3'>
											<p className='c3_p1 w-100'>
												Private limited Company RoC Compliance
											</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>
														Provide your Name, Email & Mobile No. and click Get
														Start Now
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert will call you and send you an email with
														list of required details/documents.
													</li>
													<li className='c3_p2 mt-3'>
														Kindly email the requested documents to us to start
														the ROC filing process.
													</li>
													<li className='c3_p2 mt-3'>
														Our Expert Team will help you to complete all your
														compliances done.
													</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={
														baseVar + '/' + 'private-limited-roc-compliance'
													}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch2'>
										Popular Services
									</div>
									<div className='c3_c1  d-md-flex d-flex-none justify-content-center  align-items-center main_order'>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 ps-lg-5 ps-sm-2 order_1'>
											<p className='c3_p1 w-100'> OPC RoC Compliance</p>
											<ul></ul>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>Company Reports</li>
													<li className='c3_p2 mt-3'>
														Financial Statement Preparation
													</li>
													<li className='c3_p2 mt-3'>Form AOC-4 Filing</li>
													<li className='c3_p2 mt-3'>Form MGT-7 Filing</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={
														baseVar + '/' + 'one-person-company-roc-compliance'
													}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
										<div className='C3_img align-items-center d-flex mx-4 order_0 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={rocImg2}
												alt='OPC RoC Compliance'
												width='266'
												height='159'
												title='OPC RoC Compliance'></img>
										</div>
									</div>
								</Col>
							</Row>
						</div>
						<div className='c3_m1'>
							<Row className='C3_r1 px-3'>
								<Col className='c3_section  mx-md-5 mx-lg-0'>
									<div className='position-absolute batch'>
										Popular Services
									</div>
									<div
										className='c3_c1 d-lg-flex d-flex-none  justify-content-center align-items-center'
										style={{ textAlign: '-webkit-center' }}>
										<div className='C3_img align-items-center d-flex mx-4 justify-content-center'>
											<img
												loading='lazy'
												className=' img-fluid ts_img_width pt-5 pt-lg-0'
												src={rocImg3}
												alt='LLP RoC Compliance'
												width='260'
												height='202'
												title='LLP RoC Compliance'></img>
										</div>
										<div className='c3_p mt-4 px-3 col-lg-6 col-md-8 me-md-3'>
											<p className='c3_p1 w-100'> LLP RoC Compliance</p>
											<p className='c3_p2 mt-3' xs={4}>
												Documents required to register your PVT Ltd Company:
											</p>
											<div>
												<ul>
													<li className='c3_p2 mt-3'>LLP Reports</li>
													<li className='c3_p2 mt-3'>
														Financial Statement Preparation
													</li>
													<li className='c3_p2 mt-3'>Form 11 Filing</li>
													<li className='c3_p2 mt-3'>Form 8 Filing</li>
												</ul>
												<a
													title='Learn More'
													className='text-white text-decoration-none'
													href={baseVar + '/' + 'llp-roc-compliance'}>
													<button className='c1_c1_btn1 p-3 ms-lg-3 mt-2'>
														{' '}
														Learn More{' '}
													</button>
												</a>
											</div>
										</div>
									</div>
								</Col>
							</Row>
						</div>
					</div>
				</Tab>
			</Tabs>
		</div>
	);
}

export default TabSectionScroll;
