import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import './chooseYourService.css';
import { Row, Col } from 'react-bootstrap';
import { MdOutlineClose } from 'react-icons/md';
import Registration from '../registration/Registration.jsx';
import $ from 'jquery';
// Modal.setAppElement("#yourAppElement");

import { imgUrl } from '../../../Global/GlobalVariable';

var img1 = imgUrl + '/public/ui/model_icon1.svg';
var img2 = imgUrl + '/public/ui/model_icon2.svg';
var img3 = imgUrl + '/public/ui/model_icon3.svg';
var img4 = imgUrl + '/public/ui/model_icon4.svg';
var img5 = imgUrl + '/public/ui/model_icon5.svg';

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		maxWidth: '70%',
		borderRadius: '20px',
		minHeight: '90vh',
		maxHeight: '90vh',
		overflow: 'hidden',
		padding: '0px',
	},
};

var data = null;

function ChooseYourService({ isOpen, onRequestClose }) {
	const [registration, setRegistration] = useState(false);
	const [btnId, setBtnId] = useState();
	const [incomeTax, setIncomeTax] = useState(false);

	const btnIdTimeOut = () => {
		setBtnId();
	};

	const handleChange = () => {
		if (btnId == 0 || btnId == 1 || btnId == 2 || btnId == 3 || btnId == 4) {
			registrationHandleClick();
			setTimeout(btnIdTimeOut, 1000);
		}
	};

	const registrationHandleClick = () => {
		if (!registration) {
			setRegistration(false <= true);
		} else {
			setRegistration(true <= false);
		}
	};

	useEffect(() => {
		handleChange();
		if (localStorage.getItem('close') === 'true') {
			setTimeout(btnIdTimeOut, 1000);
			setRegistration(false);
			$('.ReactModal__Overlay').addClass('d-none');
			localStorage.clear();
		}
	}, [btnId, localStorage.getItem('close')]);

	$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	const scrollFn = () => {
		$('.popup_model_onScroll').removeClass('popup_model_onScroll_bg');
		setTimeout(fadeInFn, 1000);
	};
	const fadeInFn = () => {
		$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	};

	return (
		<div className='popups '>
			<Modal
				isOpen={localStorage.getItem('close') === 'true' ? false : isOpen}
				onRequestClose={onRequestClose}
				style={customStyles}
				contentLabel='Example Modal'>
				<div
					className='  popup_model_onScroll popup_model_onScroll_bg  fade_in'
					onScroll={scrollFn}>
					<div className='p-3'>
						<div className='d-flex justify-content-between my-3'>
							<p className='model_p   mb-3 mt-lg-3 ps-md-3 '>
								Choose your service, we will help you on what to do next!
							</p>
							<button
								onClick={onRequestClose}
								className='border-0 bg-white text-right'>
								<p
									className='display-6 fw-2 mt-0'
									style={{
										fontWeight: '500',
										color: '#3C3C3C',
										fontSize: '30px',
										opacity: '0.8',
									}}>
									<MdOutlineClose />
								</p>
							</button>
						</div>

						<div className=' m-3 mx-lg-5 mb-lg-5'>
							<div>
								<Row className='mt-lg-4   choose_service_container_card d-flex align-items-center justify-content-center flex-wrap'>
									<Col
										lg={4}
										md={6}
										sm={6}
										className='
                     d-flex justify-content-center cs_box_height'>
										<div className='popup2_c1_img  text-center align-items-center justify-content-center'>
											<button
												className=' border-0 bg-white'
												name='btn'
												onClick={() => {
													setIncomeTax(false);
													setBtnId(0);
												}}>
												<img
													className='img-fluid'
													src={img1}
													alt='service icon'
													title='service icon'
												/>
												<p className='mb-0 text-center popup2_c1_p1'>
													Register <br></br> New Business
												</p>
											</button>
										</div>
									</Col>
									<Col
										lg={4}
										md={6}
										sm={6}
										className='
                      d-flex justify-content-center cs_box_height'>
										<div className='popup2_c1_img  text-center align-items-center justify-content-center'>
											<button
												className=' border-0 bg-white'
												name='btn'
												onClick={() => {
													setIncomeTax(false);
													setBtnId(1);
												}}>
												{' '}
												<img
													className=' img-fluid'
													src={img5}
													alt='service icon'
													title='service icon'
												/>
												<p className='mb-0 text-center popup2_c1_p1'>
													Manage Your <br></br> Business{' '}
												</p>
											</button>
										</div>
									</Col>
									<Col
										lg={4}
										md={6}
										sm={6}
										className='
                      d-flex justify-content-center cs_box_height'>
										<div className='popup2_c1_img  text-center align-items-center justify-content-center '>
											<button
												className=' border-0 bg-white'
												name='btn'
												onClick={() => {
													setIncomeTax(false);
													setBtnId(2);
												}}>
												{' '}
												<img
													className=' img-fluid'
													src={img2}
													alt='service icon'
													title='service icon'
												/>
												<p className='mb-0 text-center popup2_c1_p1'>
													GST <br></br>Services{' '}
												</p>
											</button>
										</div>
									</Col>

									<Col
										lg={4}
										md={6}
										sm={6}
										className=' d-flex justify-content-center cs_box_height'>
										<div className='popup2_c1_img  text-center align-items-center justify-content-center'>
											<button
												className=' border-0 bg-white'
												value='3'
												name='btn'
												onClick={() => {
													setIncomeTax(false);
													setBtnId(3);
												}}>
												{' '}
												<img
													className=' img-fluid'
													src={img4}
													alt='service icon'
													title='service icon'
												/>
												<p className='mb-0 text-center popup2_c1_p1'>
													Grow Your <br></br> Business{' '}
												</p>
											</button>
										</div>
									</Col>
									<Col
										lg={4}
										md={6}
										sm={6}
										className=' d-flex justify-content-center cs_box_height'>
										<div className='popup2_c1_img  text-center align-items-center justify-content-center'>
											<button
												className=' border-0 bg-white'
												name='btn'
												onClick={() => {
													setIncomeTax(false);
													setBtnId(4);
												}}>
												{' '}
												<img
													className=' img-fluid'
													src={img3}
													alt='service icon'
												/>
												<p className='mb-0 text-center popup2_c1_p1'>
													Income Tax <br></br> Filing{' '}
												</p>
											</button>
										</div>
									</Col>
								</Row>
							</div>
						</div>
					</div>
				</div>
			</Modal>
			{registration && (
				<Registration
					data={btnId}
					incomeTax={incomeTax}
					isOpen={registration}
					onRequestClose={registrationHandleClick}
				/>
			)}
		</div>
	);
}

export default ChooseYourService;
