import React, { useRef } from 'react';
import { BiSearchAlt2 } from 'react-icons/bi';
import {
	CategoriesBase,
	baseUrl,
	baseVar,
	nlEmail,
	recentArticlesBase,
} from '../../Global/GlobalVariable';
import { useState } from 'react';
import { useEffect } from 'react';
import { blogCommon, newsLetterApi, recentArticles } from '../../axios/axios';
import axios from 'axios';
import { toast } from 'react-toastify';
import ServiceSuccess from '../../components/popup/serviceFormRegister/ServiceFormRegister.jsx';
import {
	serviceInitial,
	name_re,
	mobile_re,
	email_re,
} from '../../Global/GlobalVariable';
import Modal from 'react-modal';
import $ from 'jquery';
import { MdOutlineClose } from 'react-icons/md';

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		maxWidth: '90%',
		borderRadius: '20px',
		maxHeight: '90vh',
		overflow: 'hidden',
		padding: '0px 3px 0px 6px',
	},
};

function SideMenu() {
	const [articles, setArticle] = useState([]);
	const [serviceSuccess, setServiceSuccess] = useState(false);
	const [fromValue, setFromValue] = useState(serviceInitial);
	const [nlfromValue, setNlFromValue] = useState(nlEmail);
	const [nameErr, setNameErr] = useState();
	const [mobErr, setMobErr] = useState();
	const [emailErr, setEmailErr] = useState();
	const [searchBox, setSearchBox] = useState();
	const [selectedOption, setSelectedOption] = useState(null);
	const [id, setId] = useState('');
	const [serviceForm, setServiceForm] = useState(false);
	const [category, setCategory] = useState([]);
	const [modalIsOpen, setIsOpen] = useState(false);
	const [nlEmailErr, setNlEmailErr] = useState(false);

	const formRef = useRef(null);
	const formRefEmail = useRef(null);

	function closeModal() {
		setIsOpen(false);
	}

	const serviceFormFn = () => {
		if (!serviceForm) {
			setServiceForm(false <= true);
		} else {
			setServiceForm(true <= false);
		}
	};

	// search dropdown fn for min md
	const searchInput = async (e) => {
		if (e) {
			const options = document.querySelectorAll('#browsers option');
			var optionsArray = Array.from(options).map((option) => option.value);
			var x = document.getElementById('myInput2').value;
			if (optionsArray.includes(x)) {
				setId(x);
				setSearchBox(false);
			} else {
				setSearchBox(true);
			}

			let value = e.target.value;
			await axios
				.get(`${baseUrl}/GetSearchServicesList?search=${value}`)
				.then((res) => {
					setSelectedOption(res.data);
				});
		}
	};

	// search dropdown fn for max md
	const searchInput2 = async (e) => {
		if (e) {
			const options = document.querySelectorAll('#browsers option');
			var optionsArray = Array.from(options).map((option) => option.value);
			var x = document.getElementById('myInput3').value;
			if (optionsArray.includes(x)) {
				setId(x);
				setSearchBox(false);
			} else {
				setSearchBox(true);
			}

			let value = e.target.value;
			await axios
				.get(`${baseUrl}/GetSearchServicesList?search=${value}`)
				.then((res) => {
					setSelectedOption(res.data);
				});
		}
	};

	// form validation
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
		formRef.current.reset();

		searchInput();

		let button = document.getElementById('atag');

		e.preventDefault();
		let formData = new FormData();
		formData.append('url', id);
		formData.append('name', fromValue.name);
		formData.append('mobile', fromValue.mobile);
		formData.append('email', fromValue.email);
		if (
			nameErr === false &&
			mobErr === false &&
			emailErr === false &&
			searchBox === false
		) {
			const serviceFormApi = async () => {
				await axios.post(`${baseUrl}/serviceEnquiry`, formData).then((res) => {
					if (res.data.status === '1') {
						toast.success('Thank you for submitting the form');
						button.click();
						// setTimeout(navigateFn, 3000);
						serviceSuccesss();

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

	// open modal
	const serviceSuccesss = () => {
		if (!serviceSuccess) {
			setServiceSuccess(false <= true);
		} else {
			setServiceSuccess(true <= false);
		}
	};

	// recent articles api and category

	const sideMenuFn = async () => {
		await recentArticles(recentArticlesBase, 1).then((res) => {
			if (res) {
				setArticle(res?.data?.data);
			}
		});
		await blogCommon(CategoriesBase).then((res) => {
			if (res) {
				setCategory(res?.data?.data);
			}
		});
	};

	useEffect(() => {
		sideMenuFn();
	}, []);

	// scroll fn
	$('.popup_model_onScrollsc').addClass('popup_model_onScroll_bgsc');
	const scrollFn = () => {
		$('.popup_model_onScrollsc').removeClass('popup_model_onScroll_bgsc');
		setTimeout(fadeInFn, 1000);
	};
	const fadeInFn = () => {
		$('.popup_model_onScrollsc').addClass('popup_model_onScroll_bgsc');
	};

	const serviceModel = () => {
		setIsOpen(true);
	};

	// news letter

	const onChangEmail = (e) => {
		let validEmail = email_re.test(e?.target?.value);
		if (!validEmail) {
			setNlEmailErr(true);
		} else {
			setNlEmailErr(false);
			setNlFromValue({ ...nlfromValue, email: e.target.value });
		}
	};

	const newsLetter = async (e) => {
		e.preventDefault();

		if (nlEmailErr === false) {
			if (nlfromValue.email === '') {
				setNlEmailErr(true);
			} else {
				await newsLetterApi(nlfromValue.email).then(() => {
					toast.success('Thank you for subscribing');
					formRefEmail.current.reset();
					setNlEmailErr();
				});
			}
		} else {
			toast.warn('Fill The Field With Valid Email');
		}
	};

	return (
		<div>
			{id !== '' && (
				<a
					rel='nofollow'
					title='atag'
					id='atag'
					href={`${baseUrl}/file-download/${id}`}
					download></a>
			)}
			<div
				className='ms-lg-5
			'>
				{/* recent articles */}
				<div className=' mt-3 mt-lg-0'>
					<p className='B_recent_details_data text-start'>Recent Articles</p>
					{articles?.map((res) => (
						<>
							<a
								className='d-flex align-items-center my-4 text-decoration-none'
								href={baseVar + '/blog/' + res.blog_url}
								title={res.blog_url}>
								<img
									className='B_recent_articles'
									src={res.livethumbimageurl}
									alt='RecentImgBlog'
									title={res.blog_title}
								/>
								<div>
									<p className='B_recent_details_desc text-start ms-4'>
										{res.Description}
									</p>
									<p className='SM_recent_data mb-0'>{res.datetime}</p>
								</div>
							</a>
							<hr />
						</>
					))}
				</div>

				{/* Form */}
				<div className='d-none d-md-block'>
					<div>
						<p className='B_recent_details_data text-start mt-lg-5 mt-3'>
							Download your quote
						</p>
					</div>
					<div className='form_container2 my-4 w-75'>
						<form ref={formRef} onSubmit={handleSubmit}>
							<div>
								<label
									htmlFor='name'
									className='d-block text-start c1_c1_label mb-2 '>
									Choose the service
									<span className='text-danger '>*</span>
								</label>
								<div
									id='myDropdown'
									className='dropdown-content d-inline-block m-0 position-relative w-100 mb-3'>
									<input
										className='py-2 c1_c1_input'
										type='text'
										placeholder='Search for Services'
										id='myInput2'
										list='browsers'
										onChange={searchInput}
										autocomplete='off'
									/>
									<i>
										<BiSearchAlt2 style={{ marginTop: '-9px' }} />
									</i>
									<datalist id='browsers'>
										{selectedOption?.map((res, i) => {
											return (
												<option
													value={res.service_url}
													id={res.service_url}
													onClick={(e) => {
														serviceFormFn(e);
													}}>
													{res.service_name}
												</option>
											);
										})}
									</datalist>{' '}
									{searchBox && (
										<p className='text-danger text-start errMsg mt-2'>
											Select services
										</p>
									)}
								</div>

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
									<p className='text-danger text-start errMsg mt-2 mb-0'>
										Enter Valid Email
									</p>
								)}
							</div>
							<div className='d-flex  justify-content-center'>
								<button
									className='my-4  w-100 mb-lg-3 mt-4 c1_c1_btn'
									type='submit'>
									Download Quote
								</button>
							</div>
						</form>
					</div>
				</div>
				{/* modal form for max sm */}
				<div className='d-block d-lg-none d-flex justify-content-center'>
					{' '}
					<Modal
						isOpen={modalIsOpen}
						onRequestClose={closeModal}
						style={customStyles}
						contentLabel='Example Modal'
						className=''>
						<div
							className='popup_model_onScrollsc popup_model_onScroll_bgsc fade_in'
							onScroll={scrollFn}>
							<div className='d-flex align-items-center justify-content-between'>
								<p className='s_popup_headTx'>Get In Touch</p>
								<button
									onClick={closeModal}
									className='border-0 bg-white text-right w-25 mb-2'>
									<p
										className='display-6 fw-2 mt-0 text-end'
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
							<div className='form_container '>
								<form ref={formRef} onSubmit={handleSubmit}>
									<div>
										<label
											htmlFor='name'
											className='d-block text-start c1_c1_label mb-2 '>
											Choose the service
											<span className='text-danger '>*</span>
										</label>
										<div
											id='myDropdown'
											className='dropdown-content d-inline-block m-0 position-relative w-100 mb-3'>
											<input
												className='py-2 c1_c1_input'
												type='text'
												placeholder='Search for Services'
												id='myInput3'
												list='browsers'
												onChange={searchInput2}
												autocomplete='off'
											/>
											<i>
												<BiSearchAlt2 style={{ marginTop: '-9px' }} />
											</i>
											<datalist id='browsers'>
												{selectedOption?.map((res, i) => {
													return (
														<option
															value={res.service_url}
															id={res.service_url}
															onClick={(e) => {
																serviceFormFn(e);
															}}>
															{res.service_name}
														</option>
													);
												})}
											</datalist>{' '}
											{searchBox && (
												<p className='text-danger text-start errMsg mt-2'>
													Select services
												</p>
											)}
										</div>
									</div>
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
											Mobile Number<span className='text-danger '>*</span>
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
											<p className='text-danger text-start errMsg mt-2 mb-0'>
												Enter Valid Email
											</p>
										)}
									</div>
									<div className='d-flex  justify-content-center'>
										<button
											className='my-4  w-100 mb-lg-3 mt-4 c1_c1_btn'
											type='submit'>
											Download Quote
										</button>
									</div>
								</form>
							</div>
						</div>
					</Modal>
					<div className='w-100 download_qt d-block d-md-none d-lg-none'>
						<button
							className='my-4  w-75 mb-lg-3 mt-4 c1_c1_btn'
							onClick={serviceModel}>
							Download Quote
						</button>
					</div>
				</div>
				{/* category List */}
				<div>
					<p className='B_recent_details_data text-start mt-lg-5 mt-3 '>
						Categories
					</p>
					<div className='col-lg-10  mt-3 b_categories_section'>
						{category &&
							category.map((res) => (
								<button
									className='b_categories_btn'
									onClick={() => {
										window.location.href =
											baseVar + '/blog/category/' + res.url;
									}}>
									{res.category}
								</button>
							))}
					</div>
					<div class='subscribe_form mt-3'>
						<h3>Subscribe to newsletter</h3>
						<form ref={formRefEmail}>
							<div class='col-md-12 mb-4 text-start'>
								<label for=''>
									Email ID<span class='required'>*</span>
								</label>
								<input
									id='email'
									className='w-100 py-2 c1_c1_input'
									type='email'
									onChange={onChangEmail}
									name='email'
									placeholder='Enter Your Email ID'
									autocomplete='off'
								/>
								{nlEmailErr && (
									<p className='text-danger text-start errMsg mt-2 mb-0'>
										Enter Valid Email
									</p>
								)}
							</div>
							<div className='d-flex  justify-content-center'>
								<button
									className=' w-100 mb-lg-3 c1_c1_btn newsletter'
									onClick={newsLetter}>
									Subscribe to newsletter
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>

			{serviceSuccess && (
				<ServiceSuccess
					isOpen={serviceSuccess}
					onRequestClose={serviceSuccesss}
				/>
			)}
		</div>
	);
}

export default SideMenu;
