import React, { useState, useEffect, useRef } from 'react';
import {
	serviceInitial,
	name_re,
	mobile_re,
	email_re,
} from '../../../Global/GlobalVariable';
import { toast } from 'react-toastify';
import Modal from 'react-modal';
import { serviceContentList } from '../../../axios/axios';
import { MdOutlineClose, MdArrowBack } from 'react-icons/md';
import './serviceform.css';
import Preview from '../preview/Preview.jsx';
import axios from 'axios';
import { baseUrl } from '../../../Global/GlobalVariable';
import { useNavigate } from 'react-router-dom';
import $ from 'jquery';
import ServiceSuccess from '../../popup/serviceFormRegister/ServiceFormRegister.jsx';
import { imgUrl } from '../../../Global/GlobalVariable';

var sample_pdf = imgUrl + '/public/ui/quote_page-0001.jpg';

// Modal.setAppElement("#yourAppElement");

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		maxWidth: '80%',
		minWidth: '80%',
		borderRadius: '20px',
		minHeight: '90vh',
		maxHeight: '90vh',
		overflow: 'hidden',
		padding: '0',
	},
};

function ServiceForm({ isOpen, onRequestClose, id, serviceName }) {
	const [preview, setPreview] = useState(false);
	const [fromValue, setFromValue] = useState(serviceInitial);
	const [nameErr, setNameErr] = useState();
	const [mobErr, setMobErr] = useState();
	const [emailErr, setEmailErr] = useState();
	const [data, setData] = useState();
	const [serviceSuccess, setServiceSuccess] = useState(false);

	const formRef = useRef(null);

	const navigate = useNavigate();

	var button = document.getElementById('atag');

	const localStorages = () => {
		localStorage.setItem('close', 'true');
		$('.ReactModal__Overlay').addClass('d-none');
		localStorage.clear();
	};

	const navigateFn = () => {
		navigate('/acknowledgement');
	};

	const dataContent = async () => {
		await serviceContentList({ id }).then((res) => setData(res.data));
	};
	useEffect(() => {
		dataContent();
	}, [id]);

	const previewhandleClick = () => {
		if (!preview) {
			setPreview(false <= true);
		} else {
			setPreview(true <= false);
		}
	};

	const handleChange = (event) => {
		if (event.target.name === 'name') {
			let validName = name_re.test(event.target.value);
			if (!validName) {
				setNameErr(true);
			} else {
				setFromValue({ ...fromValue, name: event.target.value });
				setNameErr(false);
			}
		}
		if (event.target.name === 'mobileNumber') {
			let validNumber = mobile_re.test(event.target.value);
			if (!validNumber) {
				setMobErr(true);
			} else {
				setFromValue({ ...fromValue, mobile: event.target.value });
				setMobErr(false);
			}
		}
		if (event.target.name === 'email') {
			let validEmail = email_re.test(event.target.value);
			if (!validEmail) {
				setEmailErr(true);
			} else {
				setFromValue({ ...fromValue, email: event.target.value });
				setEmailErr(false);
			}
		}
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		let formData = new FormData();
		formData.append('url', id);
		formData.append('name', fromValue.name);
		formData.append('mobile', fromValue.mobile);
		formData.append('email', fromValue.email);
		if (nameErr === false && mobErr === false && emailErr === false) {
			const serviceFormApi = async () => {
				await axios.post(`${baseUrl}/serviceEnquiry`, formData).then((res) => {
					if (res.data.status === '1') {
						toast.success('Thank you for submitting the form');
						button.click();
						// setTimeout(navigateFn, 3000);
						serviceSuccesss();
						formRef.current.reset();
						setNameErr();
					} else {
						toast.warn('Fill Valid Information In Email and Mobile Field');
					}
				});
			};
			serviceFormApi();
		} else {
			toast.warn(
				'Fill the mandatory information in the form to download your quotation'
			);
		}
	};
	$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	const scrollFn = () => {
		$('.popup_model_onScroll').removeClass('popup_model_onScroll_bg');
		setTimeout(fadeInFn, 1000);
	};
	const fadeInFn = () => {
		$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	};
	const serviceSuccesss = () => {
		if (!serviceSuccess) {
			setServiceSuccess(false <= true);
		} else {
			setServiceSuccess(true <= false);
		}
	};
	useEffect(() => {
		if (localStorage.getItem('close') === 'true') {
			$('.ReactModal__Overlay').addClass('d-none');
			localStorage.clear();
		}
	}, [localStorage.getItem('close')]);

	return (
		<div>
			<a
				rel='nofollow'
				title='atag'
				id='atag'
				href={`${baseUrl}/file-download/${id}`}
			/>

			<div className='popups'>
				<Modal
					isOpen={isOpen}
					onRequestClose={onRequestClose}
					style={customStyles}
					contentLabel='Example Modal'>
					<div
						className='popup_model_onScroll popup_model_onScroll_bg fade_in'
						onScroll={scrollFn}>
						<div className='p-2'>
							<div className='d-flex justify-content-between my-lg-3'>
								<div className='d-flex mt-lg-2 ms-md-2 align-items-md-center'>
									<h3
										onClick={onRequestClose}
										className='me-md-3 me-2'
										style={{ cursor: 'pointer' }}>
										<MdArrowBack />
									</h3>
									<p className='model_p mb-0 w-100'>{serviceName} </p>
								</div>
								<button
									onClick={localStorages}
									className='border-0 bg-white text-rigth '>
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
							<div>
								<div className='container ms-lg-5 mt-3'>
									<div className='row justify-content-center'>
										{data?.require_list_active?.map((res, i) => {
											return (
												<div
													key={i}
													className='col-12 col-lg-4 col-md-10 mb-4 fade_in'>
													<div className=''>
														<h3
															className='popup-title p-2 ps-3 my-2'
															style={{ marginTop: '-6px' }}>
															{res.require_list}
														</h3>
														<div className='popup-uls '>
															<ul>
																{res.req_det_active.map((res, i) => {
																	return (
																		<li
																			key={i}
																			className='text-decoration-none '>
																			{res.require_details}
																		</li>
																	);
																})}
															</ul>
														</div>
													</div>
												</div>
											);
										})}

										<div className='col-12 col-lg-5 col-md-10 mb-4'>
											<div className='d-flex justify-content-between align-items-center'>
												<h3 className='popup-title p-2 ps-3 my-4'>
													Download your Quotation
												</h3>
												<a
													title={id}
													className='me-lg-5 me-md-5 me-3 text-dark text-end'
													href={id}>
													Know More
												</a>
											</div>

											<div className='pe-lg-5  ps-lg-3'>
												<form ref={formRef} onSubmit={handleSubmit}>
													<div>
														<label
															htmlFor='name'
															className='d-block text-start c1_c1_label mb-2 '>
															Full Name<span className='text-danger '>*</span>
														</label>
														<input
															id='name'
															className='w-100 py-2 c1_c1_input ps-3'
															type='text'
															name='name'
															onChange={handleChange}
															placeholder='Enter Full Name'
														/>
														{nameErr && (
															<p className='text-danger  text-start errMsg mt-2'>
																Enter Valid Name
															</p>
														)}
													</div>
													<div>
														<label
															htmlFor='mobileNumber'
															className='d-block text-start c1_c1_label mb-2 mt-4'>
															Mobile Number
															<span className='text-danger '>*</span>
														</label>
														<input
															id='mobileNumber'
															className='w-100 py-2 c1_c1_input ps-3'
															type='text'
															maxLength='10'
															onChange={handleChange}
															name='mobileNumber'
															placeholder='Enter Your Mobile Number'
														/>
														{mobErr && (
															<p className='text-danger text-start errMsg mt-2'>
																Enter Valid Mobile Number
															</p>
														)}
													</div>
													<div>
														<label
															htmlFor='email'
															className='d-block text-start c1_c1_label mb-2 mt-4'>
															Email<span className='text-danger '>*</span>
														</label>
														<input
															id='email'
															className='w-100 py-2 c1_c1_input ps-3'
															type='email'
															onChange={handleChange}
															name='email'
															placeholder='Enter Your Email ID'
														/>
														{emailErr && (
															<p className='text-danger text-start mb-0 errMsg mt-2'>
																Enter Valid Email
															</p>
														)}
													</div>
													<div className='d-flex  justify-content-lg-end justify-content-center '>
														<button
															className='my-4 px-4 download_button mb-lg-3 mt-4 '
															type='submit'>
															Download Quote{' '}
														</button>
													</div>
												</form>
											</div>
										</div>
										<div className='col-12 col-lg-7 col-md-10 mb-4'>
											<div className=''>
												<h3 className='popup-title p-2 my-4'>
													Quotation Preview{' '}
												</h3>
												<div
													className='popup-uls ps-3'
													onClick={previewhandleClick}
													style={{ cursor: 'pointer' }}>
													<img
														src={sample_pdf}
														alt='sample_pdf'
														title='sample_pdf'
														className='preview_samp img-fluid '
													/>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</Modal>
			</div>
			{preview && (
				<Preview isOpen={Preview} onRequestClose={previewhandleClick} />
			)}
			{serviceSuccess && (
				<ServiceSuccess
					isOpen={serviceSuccess}
					onRequestClose={serviceSuccesss}
				/>
			)}
		</div>
	);
}

export default ServiceForm;
