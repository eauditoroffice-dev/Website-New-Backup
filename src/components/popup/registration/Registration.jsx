import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import './registration.css';
import { serviceList } from '../../../axios/axios';
import { MdOutlineClose, MdArrowBack } from 'react-icons/md';
import { BiSearchAlt2 } from 'react-icons/bi';
import ServiceForm from '../service_form/ServiceForm.jsx';
import IncomeTax from '../incomeTax/IncomeTax.jsx';
import axios from 'axios';
import { baseUrl } from '../../../Global/GlobalVariable';
import $ from 'jquery';

// Modal.setAppElement("#yourAppElement");

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		minWidth: '70%',
		maxWidth: '70%',
		borderRadius: '20px',
		maxHeight: '90vh',
		minHeight: '90vh',
		overflow: 'hidden',
		padding: '0',
	},
};
function Registration({ isOpen, onRequestClose, data }) {
	const [serviceData, setServiceData] = useState({});
	const [dataName, setDataName] = useState('');
	const [dataList, setDataList] = useState([]);
	const [serviceForm, setServiceForm] = useState(false);
	const [serviceName, setServiceName] = useState();
	const [selectedOption, setSelectedOption] = useState(null);
	const [incomeTax, setIncomeTax] = useState(false);

	const searchInput = async (e) => {
		let value = e.target.value;
		await axios
			.get(`${baseUrl}/GetSearchServicesList?search=${value}`)
			.then((res) => {
				setSelectedOption(res.data);
			});
	};
	const serviceListFn = async () => {
		await serviceList().then((res) => {
			setDataList(res.data[data]);
		});
	};

	const localStorages = () => {
		localStorage.setItem('close', 'true');
		$('.ReactModal__Overlay').addClass('d-none');
		localStorage.clear();
	};

	useEffect(() => {
		serviceListFn();
		if (data === 0) {
			setDataName('Register New Business');
		} else if (data === 1) {
			setDataName('Manage Your Business');
		} else if (data === 2) {
			setDataName('GST Services');
		} else if (data === 3) {
			setDataName('Grow Your Business');
		} else if (data === 4) {
			setDataName('Income Tax Filling');
		}
	}, []);

	const serviceFormFn = () => {
		if (!serviceForm) {
			setServiceForm(false <= true);
		} else {
			setServiceForm(true <= false);
		}
	};
	useEffect(() => {
		if (localStorage.getItem('close') === 'true') {
			$('.ReactModal__Overlay').addClass('d-none');
			localStorage.clear();
		}
	}, [localStorage.getItem('close')]);

	$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	const scrollFn = () => {
		$('.popup_model_onScroll').removeClass('popup_model_onScroll_bg');
		setTimeout(fadeInFn, 1000);
	};
	const fadeInFn = () => {
		$('.popup_model_onScroll').addClass('popup_model_onScroll_bg');
	};

	const testPopup = (res) => {
		if (res.service_url === 'income-tax-returns-filing') {
			setIncomeTax(true);
			serviceFormFn();
			setServiceData(res.service_url);
			setServiceName(res.service_name);
		} else {
			setIncomeTax(false);
			serviceFormFn();
			setServiceData(res.service_url);
			setServiceName(res.service_name);
		}
	};

	return (
		<div className='popups'>
			<Modal
				isOpen={isOpen}
				onRequestClose={onRequestClose}
				style={customStyles}
				contentLabel='Example Modal'>
				<div
					className=' popup_model_onScroll popup_model_onScroll_bg fade_in'
					onScroll={scrollFn}>
					<div className='py-2'>
						<div className='d-flex justify-content-between align-items-center my-lg-3'>
							<div className='d-flex mt-lg-2 ms-md-3 align-items-center'>
								<h3
									onClick={onRequestClose}
									className='me-md-3 mb-0 me-2'
									style={{ cursor: 'pointer' }}>
									<MdArrowBack />
								</h3>
								<p className='model_p mb-0 w-100'>{dataName} </p>
							</div>
							<button
								onClick={localStorages}
								className='border-0 bg-white text-rigth '>
								<p
									className='display-6 fw-2 mt-0 mb-0'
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
						<div className='ms-lg-5 ms-md-4 mt-3'>
							<div className='dropdown me-3 mt-3 R_custom_marg'>
								<div
									id='myDropdown'
									className='dropdown-content d-inline-block m-1 position-relative w-100'>
									<input
										className='popup_search'
										type='text'
										placeholder='Search for Services'
										id='myInput'
										onChange={searchInput}
									/>
									<i>
										<BiSearchAlt2 style={{ marginTop: '-9px' }} />
									</i>
									{selectedOption?.map((res, i) => {
										return (
											<a
												key={i}
												title={res.service_name}
												onClick={() => {
													serviceFormFn();
													setServiceData(res.service_url);
													setServiceName(res.service_name);
												}}
												style={{
													cursor: 'pointer',
													color: '#585858',
												}}
												className='text-start text-decoration-none nav-link text-capitalize'>
												{res.service_name}
											</a>
										);
									})}
								</div>
							</div>
							<div className='container'>
								<div className='row'>
									{dataList &&
										dataList?.service_list_group?.map((res, i) => {
											return (
												<div key={i} className='col-12 col-lg-4 col-md-6 mb-4'>
													<div className=''>
														<h3 className='popup-title p-2 mb-4'>
															{res.service_group}
														</h3>
														<div className='popup-uls ps-3'>
															{res?.submenu?.map((res, i) => {
																return (
																	<a
																		key={i}
																		title={res.service_name}
																		className='text-decoration-none '
																		onClick={() => {
																			testPopup(res);
																		}}
																		style={{
																			cursor: 'pointer',
																			color: '#585858',
																		}}>
																		{res.service_name}
																	</a>
																);
															})}
														</div>
													</div>
												</div>
											);
										})}
								</div>
							</div>
						</div>
					</div>
				</div>
			</Modal>

			{!incomeTax && serviceForm && (
				<ServiceForm
					isOpen={serviceForm}
					serviceName={serviceName}
					id={serviceData}
					onRequestClose={serviceFormFn}
				/>
			)}
			{incomeTax && (
				<IncomeTax
					serviceName={serviceName}
					isOpen={serviceForm}
					id={serviceData}
					onRequestClose={serviceFormFn}
				/>
			)}
		</div>
	);
}

export default Registration;
