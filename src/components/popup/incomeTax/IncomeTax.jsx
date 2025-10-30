import React, { useState, useEffect, useRef } from 'react';
import Modal from 'react-modal';
import {
	incomeTaxInitial,
	name_re,
	mobile_re,
	email_re,
	baseVar,
	incomeTaxInitialFile,
} from '../../../Global/GlobalVariable';
import { toast } from 'react-toastify';
import { FileUploader } from 'react-drag-drop-files';

import { MdOutlineClose, MdArrowBack } from 'react-icons/md';
import { serviceContentList } from '../../../axios/axios';
import './incomeTax.css';
import axios from 'axios';
import { baseUrl } from '../../../Global/GlobalVariable';
import { useNavigate } from 'react-router-dom';
import $ from 'jquery';
import ServiceSuccess from '../../popup/serviceFormRegister/ServiceFormRegister.jsx';
import { imgUrl } from '../../../Global/GlobalVariable';

var upload_icon = imgUrl + '/public/ui/file_before_upload.svg';
var uploaded_icon = imgUrl + '/public/ui/uploaded_icon.svg';
var delete_icon = imgUrl + '/public/ui/delete_icon.svg';

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		minWidth: '70%',
		maxWidth: '80%',
		borderRadius: '20px',
		maxHeight: '90vh',
		overflow: 'hidden',
		padding: '0',
	},
};

function IncomeTax({ isOpen, onRequestClose, id, serviceName }) {
	const [service, setServicePage] = useState(false);
	const [fromValue, setFromValue] = useState(incomeTaxInitial);
	const [fromFile, setFromFile] = useState(incomeTaxInitialFile);

	const [nameErr, setNameErr] = useState();
	const [mobErr, setMobErr] = useState();
	const [emailErr, setEmailErr] = useState();
	const [imageErr, setImageErr] = useState();
	const [data, setData] = useState();
	const [serviceSuccess, setServiceSuccess] = useState(false);

	const formRef = useRef(null);
	const formRefNone = useRef(null);

	const navigate = useNavigate();

	const localStorages = () => {
		localStorage.setItem('close', 'true');
		$('.ReactModal__Overlay').addClass('d-none');
		localStorage.clear();
	};

	var button = document.getElementById('atag');

	const navigateFn = () => {
		navigate('/acknowledgement');
	};

	const dataContent = async () => {
		await serviceContentList({ id }).then((res) => setData(res.data));
	};
	useEffect(() => {
		dataContent();
	}, [id]);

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
	const fileTypes = ['JPEG', 'PDF'];

	const [file, setFile] = useState(null);
	const handleChanges = (file) => {
		setFile(file);
		if (file) {
			setFromFile({ file: file });
			toast.info('File uploaded Successfully');

			setImageErr(false);
		} else {
			setImageErr(true);
		}
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let formData = new FormData();

		if (
			nameErr === false &&
			mobErr === false &&
			emailErr === false &&
			imageErr === false
		) {
			formData.append('file', fromFile.file);
			formData.append('url', id);
			formData.append('name', fromValue?.name);
			formData.append('mobile', fromValue?.mobile);
			formData.append('email', fromValue?.email);

			const serviceFormApi = async () => {
				await axios.post(`${baseUrl}/serviceEnquiry`, formData).then((res) => {
					if (res.data.status === '1') {
						toast.success('Thank you for submitting the form');
						button.click();
						// setTimeout(navigateFn, 3000);
						serviceSuccesss();
						formRef.current.reset();
						formRefNone.current.reset();
						setNameErr();
					} else {
						toast.warn('type valid email and mobile');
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

	$('.popup_model_onScroll_it').addClass('popup_model_onScroll_bg_it');
	const scrollFn = () => {
		$('.popup_model_onScroll_it').removeClass('popup_model_onScroll_bg_it');
		setTimeout(fadeInFn, 1000);
	};
	const fadeInFn = () => {
		$('.popup_model_onScroll_it').addClass('popup_model_onScroll_bg_it');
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
		<>
			{' '}
			<a
				rel='nofollow'
				title='atag'
				id='atag'
				href={`${baseUrl}/file-download/${id}`}
			/>{' '}
			<div className='popups'>
				<Modal
					isOpen={isOpen}
					onRequestClose={onRequestClose}
					style={customStyles}
					contentLabel='Example Modal'>
					<div
						className=' popup_model_onScroll_it popup_model_onScroll_bg_it fade_in'
						onScroll={scrollFn}>
						<div className='p-2'>
							<div className='d-flex justify-content-between my-lg-3'>
								<div className='d-flex mt-lg-2 ms-md-3 align-items-md-center'>
									<h3
										onClick={onRequestClose}
										className='me-md-3 me-2'
										style={{ cursor: 'pointer' }}>
										<MdArrowBack />
									</h3>
									<h1 className='model_p mb-0 w-100'>{serviceName} </h1>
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
								<div className='container mt-3'>
									<div className='row pt-lg-3 align-items-center'>
										{/* {data?.require_list_active?.map((res) => {
                  return (
                    <div className="col-12 col-lg-4 col-md-6 mb-4">
                      <div className="">
                        <h3 className="popup-title p-2 my-4">
                          {res.require_list}
                        </h3>
                        <div className="popup-uls ps-3">
                          {res.req_det_active.map((res) => {
                            return (
                              <a
                                className="text-decoration-none text-dark"
                                href=""
                              >
                                {res.require_details}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })} */}
										<div className='col-12 col-xl-5 col-md-10 mb-4'>
											<div className=''>
												{/* <h3 className="popup-title p-2 my-4">NGO</h3> */}
												<div className='popup-uls ps-md-3'>
													<ul>
														<li>
															<div className='tabContent'>
																<p>
																	Provide your Name, Email & Mobile No. and
																	click Get Start Now
																</p>
															</div>
														</li>
														<li>
															<div className='tabContent'>
																<p>
																	Our Expert will call you and send you an email
																	with list of required details/documents
																</p>
															</div>
														</li>
														<li>
															<div className='tabContent'>
																<p>
																	Kindly email the requested documents to us to
																	start the Income tax return filing process.
																</p>
															</div>
														</li>
														<li>
															<div className='tabContent'>
																<p>
																	Our Expert Team will help you to complete all
																	your compliances done.
																</p>
															</div>
														</li>
													</ul>
												</div>
											</div>
										</div>

										<div className='col-12 col-xl-6 col-md-11 mb-4 '>
											<div className='form_container w-100  ms-5 d-none d-md-block '>
												<form
													className='d-flex justify-content-center'
													ref={formRefNone}
													onSubmit={handleSubmit}>
													{/* file uploader */}
													<div className='pe-5 mt-0'>
														<FileUploader
															multiple={false}
															handleChange={handleChanges}
															name='file'
															types={fileTypes}>
															{file ? (
																<div className='mt-5'>
																	<img
																		src={uploaded_icon}
																		alt='icon'
																		title='icon'
																	/>
																</div>
															) : (
																<div className='mt-5'>
																	<img
																		src={upload_icon}
																		alt='icon'
																		title='icon'
																	/>
																</div>
															)}
															<p className='text-center form-file text-decoration-underline mt-3'>
																Upload your form 16 document here
															</p>

															<br />
														</FileUploader>
														{file && (
															<div
																className='delete_control d-flex text-center justify-content-center mx-3'
																onClick={() => {
																	setFile('');
																	setImageErr(true);
																	setFromFile({ file: '' });
																}}
																style={{ cursor: 'pointer' }}>
																<p className=' mb-0 mx-3'>{file.name}</p>
																<img
																	src={delete_icon}
																	alt='delete icon '
																	title='delete icon'></img>
															</div>
														)}
														<p className='learn_more  mb-0'>
															Your information is safe with us
														</p>
														<a
															title='learn_more'
															className='learn_more '
															href={baseVar + '/privacy-policy'}>
															Learn more
														</a>
													</div>
													<div className='sp_form'>
														<div>
															<label
																htmlFor='name'
																className='d-block text-start c1_c1_label mb-2 '>
																Full Name<span className='text-danger '>*</span>
															</label>
															<input
																id='name'
																className='w-100 py-2 c1_c1_input'
																type='text'
																name='name'
																onChange={handleChange}
																placeholder='Enter Full Name'
															/>
															{nameErr && (
																<p className='text-danger text-start errMsg mt-2'>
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
																className='w-100 py-2 c1_c1_input'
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
																className='w-100 py-2 c1_c1_input'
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
														<div className='d-flex  justify-content-center'>
															<button
																className='my-4  w-100 mb-lg-3 mt-4 c1_c1_btn'
																type='submit'>
																File IT Return
															</button>
														</div>
													</div>
												</form>
											</div>
											<div className='d-block  d-md-none'>
												<form
													className='d-flex justify-content-center'
													ref={formRef}
													onSubmit={handleSubmit}>
													<div className=''>
														<div>
															<div
																style={{ padding: '0px !important' }}
																className='m_popup'>
																<FileUploader
																	multiple={false}
																	handleChange={handleChanges}
																	name='file'
																	types={fileTypes}>
																	{file ? (
																		<div>
																			<img
																				src={uploaded_icon}
																				alt='icon'
																				title='icon'
																			/>

																			{/* <p className="form-file">
                                    File name: {file[0].name}
                                  </p> */}
																		</div>
																	) : (
																		<div>
																			<img
																				src={upload_icon}
																				alt='icon'
																				title='icon'
																			/>
																		</div>
																	)}
																	<br />
																	<p className='form-file  text-decoration-underline mt-0'>
																		Upload your form 16 document here
																	</p>{' '}
																</FileUploader>
																{file && (
																	<div
																		className='delete_control d-flex text-center justify-content-center mx-3'
																		onClick={() => {
																			setFile('');
																			setImageErr(true);
																			setFromFile({ file: '' });
																		}}
																		style={{ cursor: 'pointer' }}>
																		<p className=' mb-0 mx-3'>{file.name}</p>
																		<img
																			src={delete_icon}
																			alt='delete icon '
																			title='delete icon'></img>
																	</div>
																)}
																<p className='learn_more_popup mb-0 mt-5'>
																	Your information is safe with us{' '}
																</p>
																<a
																	title='popup_learn_more'
																	className='popup_learn_more '
																	href={baseVar + '/privacy-policy'}>
																	Learn more
																</a>
															</div>
														</div>
														<div style={{ marginTop: '-50px' }}>
															<label
																htmlFor='name'
																className='d-block text-start c1_c1_label mb-2 mt-3'>
																Full Name<span className='text-danger '>*</span>
															</label>
															<input
																id='name'
																className='w-100 py-2 c1_c1_input ps-4'
																type='text'
																name='name'
																onChange={handleChange}
																placeholder='Enter Full Name'
															/>
															{nameErr && (
																<p className='text-danger text-start errMsg mt-2'>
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
																className='w-100 py-2 c1_c1_input ps-4'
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
																className='w-100 py-2 c1_c1_input ps-4'
																type='email'
																onChange={handleChange}
																name='email'
																placeholder='Enter Your Email ID'
															/>
															{emailErr && (
																<p className='text-danger text-start errMsg mt-2'>
																	Enter Valid Email
																</p>
															)}
														</div>

														<div className='d-flex  justify-content-center'>
															<button
																className='my-4  w-100 mb-lg-3 mt-3 download_button'
																type='submit'>
																File IT Return
															</button>
														</div>
													</div>
												</form>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</Modal>
				{serviceSuccess && (
					<ServiceSuccess
						isOpen={serviceSuccess}
						onRequestClose={serviceSuccesss}
					/>
				)}
			</div>
		</>
	);
}

export default IncomeTax;
