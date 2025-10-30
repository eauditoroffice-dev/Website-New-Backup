import React, { useState } from 'react';
import { toast } from 'react-toastify';
import {
	ContactInitialState,
	name_re,
	mobile_re,
	email_re,
} from '../../Global/GlobalVariable';
import axios from 'axios';
import { baseUrl } from '../../Global/GlobalVariable';
import { useNavigate } from 'react-router-dom';

function FromVal() {
	const [fromValue, setFromValue] = useState(ContactInitialState);
	const [nameErr, setNameErr] = useState(false);
	const [mobErr, setMobErr] = useState();
	const [emailErr, setEmailErr] = useState();
	const [messageErr, setMessageErr] = useState();

	const navigate = useNavigate();

	const onChangeName = () => {
		var name = document.myform.name.value;
		let validName = name_re.test(name);

		if (!validName) {
			setNameErr(true);
		} else {
			setFromValue({ ...fromValue, EnqName: name });
			setNameErr(false);
		}
	};

	const onChangeNumber = () => {
		var number = document.myform.mobileNumber.value;
		let validNumber = mobile_re.test(number);

		if (!validNumber) {
			setMobErr(true);
		} else {
			setFromValue({ ...fromValue, EnqMobile: number });
			setMobErr(false);
		}
	};

	const onChangEmail = () => {
		var email = document.myform.email.value;
		let validEmail = email_re.test(email);
		if (!validEmail) {
			setEmailErr(true);
		} else {
			setFromValue({ ...fromValue, EnqEmail: email });
			setEmailErr(false);
		}
	};

	const onchangemessage = () => {
		var message = document.myform.message.value;

		if (!message || message === '' || message === ' ' || message === '  ') {
			setMessageErr(true);
		} else {
			setFromValue({ ...fromValue, EnqMessage: message });
			setMessageErr(false);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		onChangeName();
		onChangeNumber();
		onChangEmail();
		onchangemessage();

		if (
			nameErr === false &&
			mobErr === false &&
			emailErr === false &&
			messageErr === false
		) {
			await axios.post(`${baseUrl}/saveEnquiry`, fromValue).then((res) => {
				if (res) {
					toast.success('Thank you for submitting the form');
					document.myform.name.value = '';
					document.myform.mobileNumber.value = '';
					document.myform.email.value = '';
					document.myform.message.value = '';
				}
			});
		} else {
			toast.warn('Fill Form Without Error');
		}
	};
	return (
		<div>
			<form name='myform' onSubmit={handleSubmit}>
				<div>
					<label className='d-block c1_c1_label mb-2 ' htmlFor='FullName'>
						Full Name<span className='text-danger '>*</span>
					</label>{' '}
					<input
						className='w-100 py-2 c1_c1_input'
						type='text'
						name='name'
						onChange={onChangeName}
						placeholder='Enter Full Name'
						id='FullName'
					/>
					{nameErr && (
						<p className='text-danger errMsg mt-2'>Enter Valid Name</p>
					)}
				</div>
				<div>
					<label
						htmlFor='MobileNumber'
						className='d-block c1_c1_label mb-2 mt-4'>
						Mobile Number<span className='text-danger '>*</span>
					</label>{' '}
					<input
						id='MobileNumber'
						className='w-100 py-2 c1_c1_input'
						type='text'
						maxLength='10'
						onChange={onChangeNumber}
						name='mobileNumber'
						placeholder='Enter Your Mobile Number'
					/>{' '}
					{mobErr && (
						<p className='text-danger errMsg mt-2'>Enter Valid Mobile Number</p>
					)}
				</div>
				<div>
					<label htmlFor='email' className='d-block c1_c1_label mb-2 mt-4'>
						Email<span className='text-danger '>*</span>
					</label>{' '}
					<input
						id='email'
						className='w-100 py-2 c1_c1_input'
						type='email'
						onChange={onChangEmail}
						name='email'
						placeholder='Enter Your Email ID'
					/>{' '}
					{emailErr && (
						<p className='text-danger errMsg mt-2'>Enter Valid Email</p>
					)}
				</div>
				<div>
					<label htmlFor='message' className='d-block c1_c1_label mb-2 mt-4'>
						Your Message<span className='text-danger '>*</span>
					</label>{' '}
					<textarea
						id='message'
						className='w-100 py-2 c1_c1_input'
						type='text'
						minLength='10'
						onChange={onchangemessage}
						name='message'
						placeholder='Enter your message here'
					/>{' '}
					{messageErr && (
						<p className='text-danger errMsg mt-1'>Enter Valid Message</p>
					)}
				</div>
				<div className='d-flex justify-content-lg-end justify-content-center'>
					<button className='my-4 mb-lg-5 c1_c1_btn' type='submit'>
						Submit
					</button>
				</div>
			</form>
		</div>
	);
}

export default FromVal;
