import React from 'react';
import Carousel from 'react-multi-carousel';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import 'react-multi-carousel/lib/styles.css';
import { baseVar, imgUrl } from '../../Global/GlobalVariable';
import data from "./review.json";
import logosData from "./logos.json";

var googleLogo = '/static/media/google_logo.png';
var star = '/static/media/full_star.png';
var logoImg1 = '/static/media/hs_c7_logo1.svg';
var logoImg2 = '/static/media/hs_c7_logo2.svg';
var logoImg3 = '/static/media/hs_c7_logo3.svg';
var logoImg4 = '/static/media/hs_c7_logo4.svg';
var logoImg5 = '/static/media/hs_c7_logo5.svg';
var logoImg6 = '/static/media/uiuxflow.png';
var img1 = '/static/media/cc_1.png';
var img2 = '/static/media/cc_img2.png';
var img3 = '/static/media/cc_img3.png';
var img4 = '/static/media/cc_img4.png';
var img5 = '/static/media/cc_img5.png';
var img6 = '/static/media/cc_img6.png';
var img7 = '/static/media/cc_img7.png';
var img8 = '/static/media/cc_img8.png';
var img9 = '/static/media/cc_img9.png';
var img10 = '/static/media/img10.png';
var img11 = '/static/media/img11.png';
var img12 = '/static/media/img12.png';
var img13 = '/static/media/img13.png';
var img14 = '/static/media/img14.png';
var img15 = '/static/media/img15.png';
var img16 = '/static/media/img16.png';
var img17 = '/static/media/img17.png';
var img18 = '/static/media/img18.png';
var img19 = '/static/media/img19.png';
var img20 = '/static/media/img20.png';
var img21 = '/static/media/img21.png';

const imgMap = { img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21 };
const logoMap = { logoImg1, logoImg2, logoImg3, logoImg4, logoImg5, logoImg6 };

function CarouselCard() {
	const responsive = {
		superLargeDesktop: {
			breakpoint: { max: 3000, min: 1200 },
			items: 3,
			slidesToSlide: 1, // optional, default to 1.
		},
		desktop: {
			breakpoint: { max: 1200, min: 1000 },
			items: 2,
			slidesToSlide: 1, // optional, default to 1.
		},
		tablet: {
			breakpoint: { max: 1000, min: 464 },
			items: 1,
			slidesToSlide: 1, // optional, default to 1.
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1, // optional, default to 1.
		},
	};
	return (
		<div className='C6_main pt-lg-5'>
			<div id='card_carosoul' className='c6_subMain'>
				<h2 className='c7_c1_p1 my-5'>Our Happy Customers</h2>
				<Carousel
					className=''
					responsive={responsive}
					autoPlay={false}
					infinite={false}
					keyBoardControl={true}
					itemClass='carousel-item-padding-40-px'>
					{data.map((card, index) => (
						<a
							key={index}
							title={card.title}
							href={card.href}
							className="c6_c1_cardMain justify-content-center d-flex text-decoration-none"
							target="_blank"
							rel="noopener noreferrer"
						>
							<div className="c7_c1_card">
								<div>
									<div className="d-flex text-start">
										<img
											loading="lazy"
											style={{ width: "52px", height: "52px" }}
											src={imgMap[card.img]}
											alt="eauditor office"
											className="img-fluid me-3"
											width="52"
											height="52"
											title="eauditor office"
										/>
										<div>
											<p className="c7_c1_p2 mb-0">{card.title}</p>
											<p className="cc_card_subHea">{card.designation}</p>
										</div>
									</div>

									<div className="mt-1 text-start">
										<div className="d-flex">
											<img
												loading="lazy"
												style={{ width: "22px", height: "22px" }}
												src={googleLogo}
												className="img-fluid me-3"
												alt="eauditor Office"
												width="22"
												height="22"
											/>
											{[...Array(card.rating)].map((_, i) => (
												<img
													key={i}
													loading="lazy"
													src={star}
													className="me-2"
													alt="eauditor Office"
													width="22"
													height="22"
												/>
											))}
										</div>

										<p className="c7_c1_p3 mt-3">
											{card.review}
											{card.readMore && (
												<a
													className="ms-1"
													title="read more"
													target="_blank"
													rel="noopener noreferrer"
													href={card.readMore}
												>
													read more
												</a>
											)}
										</p>

										<a
											className="cc_service_link text-decoration-none"
											href={baseVar + card.serviceLink}
											title={card.serviceLink}
										>
											{card.serviceText}
										</a>
									</div>
								</div>
							</div>
						</a>
					))}
				</Carousel>
			</div>
			{/* logo */}
			<div className='c7_c1_logoMain  my-5 py-5 d-none d-lg-block'>
				<div className='d-flex justify-content-center logo_hover'>
					{logosData.map((logo, index) => (
						<img
							key={index}
							loading="lazy"
							className="mx-lg-4"
							src={logoMap[logo.img]}
							alt={logo.alt}
							width={logo.width}
							height={logo.height}
							title="eauditor Office"
						/>
					))}
					{/* <OwlCarousel
						className='owl-theme'
						loop
						margin={10}
						nav
						dots={false}
						autoplay={true}
						autoplayHoverPause={true}
						smartSpeed={250}
						fluidSpeed={300}
						responsiveRefreshRate={300}>
							{logosData.map((logo, index) => (
								<img
									key={index}
									loading="lazy"
									className="mx-lg-4"
									src={logoMap[logo.img]}
									alt={logo.alt}
									width={logo.width}
									height={logo.height}
									title="eauditor Office"
								/>
							))}
					</OwlCarousel> */}
				</div>
			</div>
			<div className='c7_c1_logoMain  mt-5 d-block d-lg-none'>
				<div className='d-flex justify-content-center'>
					<OwlCarousel
						className='owl-theme'
						loop
						margin={10}
						nav
						dots={false}
						autoplay={true}
						autoplayHoverPause={true}
						smartSpeed={250}
						fluidSpeed={300}
						responsiveRefreshRate={300}>
						<div className='item'>
							{logosData.map((logo, index) => (
								<img
									key={index}
									loading="lazy"
									className="mx-lg-4"
									src={logoMap[logo.img]}
									alt={logo.alt}
									width={logo.width}
									height={logo.height}
									title="eauditor Office"
								/>
							))}
						</div>
						{/* <div className='item'>
							<img
								loading='lazy'
								className='mx-lg-4'
								src={logoImg2}
								alt='eauditor office'
								width='137'
								title='eauditor Office'
								height='61'></img>
						</div>
						<div className='item'>
							<img
								loading='lazy'
								className='mx-lg-4'
								src={logoImg3}
								alt='eauditor office'
								width='82'
								title='eauditor Office'
								height='61'></img>
						</div>
						<div className='item'>
							<img
								loading='lazy'
								className='mx-lg-4'
								src={logoImg4}
								alt='eauditor office'
								width='243'
								title='eauditor Office'
								height='61'></img>
						</div>
						<div className='item'>
							<img
								loading='lazy'
								className='mx-lg-4'
								src={logoImg5}
								alt='eauditor office'
								width='58'
								title='eauditor Office'
								height='61'></img>
						</div> */}
					</OwlCarousel>
				</div>
			</div>
		</div>
	);
}

export default CarouselCard;
