import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { Link, animateScroll as scroll } from 'react-scroll';
import ChooseYourService from '../popup/chooseYourService/ChooseYourService.jsx';
// import { imgUrl } from '../../Global/GlobalVariable';
// import { bannerImg } from "/public/static/media/banner_img.svg"
// var right_arrow = imgUrl + '/public/ui/Rigth_arrow.png';
// var bannerImg = imgUrl + '/public/ui/banner_img.png';


function Banner() {
	const [chooseService, setChooseService] = useState(false);

	const chooseServicehandleClick = () => {
		if (!chooseService) {
			setChooseService(false <= true);
		} else {
			setChooseService(true <= false);
		}
	};

	return (
		<div className='container'>
			<Row className=' c1_c1_r1'>
				<Col md={8} lg={5} className=' '>
					<div className='text-start '>
						<h1 className='banner-content'>
							We Simplify Your Entrepreneurial Journey
						</h1>
						<p className='C1_c1_p2 mt-3 mb-0'>
							Enabling entrepreneurs to stay legally compliant.
						</p>
						<div className='d-none d-lg-block'>
							<button
								className='choose_service  p-3 px-4 '
								onClick={chooseServicehandleClick}>
								Choose your service
							</button>
							<div className='mt-5'>
								<Row className='mt-2 '>
									<Col xs={3}>
										<p className='c1_c1_p3 m-0'>1.5K</p>
										<p className='c1_c1_p4'>Business Registrations</p>
									</Col>
									<Col className='ps-5' xs={5}>
										<p className='c1_c1_p3 m-0'>10K</p>
										<p className='c1_c1_p4'>
											IT filings <br></br> per annum
										</p>
									</Col>
									<Col xs={3}>
										<p className='c1_c1_p3 m-0'>50K</p>
										<p className='c1_c1_p4'>Happy Customers</p>
									</Col>
								</Row>
								<div className='mt-4'>
									<img
										src="/static/media/rightArrow.png"
										alt='icon'
										width='47'
										height='8'
										title='icon'></img>

									<Link
										activeClass='active'
										to='card_carosoul'
										spy={true}
										smooth={true}
										offset={-70}
										duration={500}
										className='mx-3'
										style={{ color: ' #585858', cursor: 'pointer' }}>
										Words from our clients{' '}
									</Link>
								</div>
							</div>
						</div>
					</div>
				</Col>
				<Col md={12} lg={7}>
					<div className='d-flex justify-content-end mt-5 mt-lg-0'>
						<img
							rel='preload'
							src="/static/media/banner_img.svg"
							className='img-fluid '
							alt='company registration'
							title='company registration'
							height='486'
							width='634'></img>
						{/* <div data-aos="fade-up-left" data-aos-delay="300">
              <img
                src={img_1}
                className="banner-1 img-fluid"
                alt="banner"
              ></img>
            </div>
            <img src={img_2} className="banner-2 img-fluid" alt="banner"></img>
            <img src={img_3} className="banner-3 img-fluid" alt="banner"></img>
            <img src={img_4} className="banner-4 img-fluid" alt="banner"></img> */}
					</div>
					<div className='d-block d-lg-none c1_c2_service'>
						<button
							className='choose_service  p-3 px-4 mt-4 mt-md-5'
							onClick={chooseServicehandleClick}>
							Choose your service
						</button>
						<div className='mt-5'>
							<Row className='mt-2 justify-content-between me-1'>
								<Col xs={3}>
									<p className='c1_c1_p3 '>1.5K</p>
									<p className='c1_c1_p4 '>Business Registrations</p>
								</Col>
								<Col xs={4} className='ps-4 ms-2'>
									<p className='c1_c1_p3 '>10K</p>
									<p className='c1_c1_p4 '>
										IT filings <br></br> per annum
									</p>
								</Col>
								<Col xs={3}>
									<p className='c1_c1_p3 '>50K</p>
									<p className='c1_c1_p4 '>
										Happy <br></br> Customers
									</p>
								</Col>
							</Row>
							<div className='mt-4'>
								<img
									src="/static/media/rightArrow.png"
									alt='side-arrow'
									width='47'
									height='8'
									title='side-arrow'></img>
								<a
									title='card_carosoul'
									href='#card_carosoul'
									className='mx-3'
									style={{ color: ' #585858' }}>
									Words from our clients{' '}
								</a>
							</div>
						</div>
					</div>
				</Col>
			</Row>
			{chooseService && (
				<ChooseYourService
					isOpen={chooseService}
					onRequestClose={chooseServicehandleClick}
				/>
			)}
		</div>
	);
}

export default Banner;
