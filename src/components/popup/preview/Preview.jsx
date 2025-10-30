import React, { useState } from 'react';
import Modal from 'react-modal';
import { Container } from 'react-bootstrap';
import './preview.css';
import { MdOutlineClose } from 'react-icons/md';
import { imgUrl } from '../../../Global/GlobalVariable';

var pdf_img = imgUrl + '/public/ui/quote_page-0001.jpg';

const customStyles = {
	content: {
		top: '50%',
		left: '50%',
		right: 'auto',
		bottom: 'auto',
		marginRight: '-50%',
		transform: 'translate(-50%, -50%)',
		width: '40%',
		borderRadius: '5px',
		height: '90vh',
		boxShadow: '0px 0px 60px 2px rgb(0 0 0 / 10%)',
		borderRadius: '30px',
	},
};

function Preview({ isOpen, onRequestClose }) {
	const [numPages, setNumPages] = useState(null);
	const [pageNumber, setPageNumber] = useState(1);
	const [modalIsOpen, setIsOpen] = React.useState(true);

	function onDocumentLoadSuccess({ numPages }) {
		setNumPages(numPages);
		setPageNumber(1);
	}

	function changePage(offSet) {
		setPageNumber((prevPageNumber) => prevPageNumber + offSet);
	}

	return (
		<div>
			<Container>
				<Modal
					isOpen={isOpen}
					onRequestClose={onRequestClose}
					style={customStyles}
					contentLabel='Example Modal'>
					<div className='fade_in'>
						<button
							onClick={onRequestClose}
							className='border-0 bg-white text-rigth w-100 text-end fade_in'>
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
						{/* <img src={img} className="img-fluid" /> */}

						{/* <Document
							file={pdf}
							onLoadSuccess={onDocumentLoadSuccess}
							className='d-flex justify-content-center w-100'>
							{' '}
							<Page height='550' pageNumber={1} />
						</Document> */}
						<img className='img-fluid' alt='quatation' src={pdf_img} />

						{/* <div className="d-flex justify-content-md-end justify-content-center text-end">
              <button className="my-4 c1_c1_btn">
                <a
                  className="text-white text-decoration-none"
                  href={pdf}
                  download
                >
                  Download
                </a>
              </button>
            </div> */}
					</div>
				</Modal>
			</Container>
		</div>
	);
}

export default Preview;
