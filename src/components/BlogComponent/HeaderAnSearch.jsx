import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { BiSearchAlt2 } from 'react-icons/bi';

function HeaderAnSearch({ searchInput, reactHide, headName }) {
	return (
		<div>
			<Row className='my-2 mb-4 align-items-center mt-lg-4 justify-content-between'>
				<Col lg={8} md={6}>
					<div class='breadcrumbs py-md-4 py-4'>
						<nav class='dark_background'>
							<ol>
								<li>
									<a className='bd_pageName' href='/'>
										Home
									</a>
								</li>

								{!reactHide ? (
									<>
										<li>
											<a className='bd_pageName' href='/blog'>
												Blog
											</a>
										</li>
										<li className='bd_breadCrumb_mainHead text-start'>
											Blog Search
										</li>
									</>
								) : headName !== undefined ? (
									<>
										<li>
											<a className='bd_pageName' href='/blog'>
												Blog
											</a>
										</li>
										<li className='bd_breadCrumb_mainHead text-start'>
											CategoryList
										</li>
									</>
								) : (
									<li className=' text-start'>
										<a href='/blog' className='bd_breadCrumb_mainHead'>
											Blog
										</a>
									</li>
								)}
							</ol>
						</nav>
					</div>
					<div>
						{!reactHide ? (
							<h1 className='text-start  main_head py-md-4'>Blog Search</h1>
						) : headName !== undefined ? (
							<h1 className='text-start  main_head py-md-4'>{headName}</h1>
						) : (
							<h1 className='text-start  main_head py-md-4'>
								eAuditor Office Blog
							</h1>
						)}
					</div>
				</Col>
				<Col lg={4} md={6} xs={12}>
					<div>
						<div className='text-end mt-md-5 mt-3'>
							<div className='dropdown-content d-inline-block position-relative w-100'>
								<input
									className='input_search w-100 py-2 py-1'
									placeholder='Type some keywords to search for blogs'
									onChange={searchInput}></input>
								<i>
									<BiSearchAlt2 style={{ marginTop: '-9px' }} />
								</i>
							</div>
						</div>
					</div>
				</Col>
			</Row>
		</div>
	);
}

export default HeaderAnSearch;
