import React, { useEffect } from 'react';
import $ from 'jquery';
import { baseVar } from '../../Global/GlobalVariable';
import ReactPaginate from 'react-paginate';
import { RiWhatsappFill } from 'react-icons/ri';
import {
	FacebookShareButton,
	LinkedinShareButton,
	TwitterShareButton,
	WhatsappShareButton,
} from 'react-share';
import SideMenu from './SideMenu.jsx';
import { imgUrl } from '../../Global/GlobalVariable';

var icon1 = '/static/media/linkedin_b.png';
var icon2 = '/static/media/facebook_b.png';
var icon3 = '/static/media/twitter_b.png';


function MoreBlog({
	data,
	search,
	searchData,
	handlePageClick,
	searchHandlePageClick,
	url,
}) {
	useEffect(() => {
		if (search) {
			$('#containerRef').show();
			$('#containerRefBtn').hide();
			$('#searchContainerRef').show();
			$('#containerRefBtn').hide();
		} else {
			$('#containerRefBtn').show();
			$('#searchContainerRef').hide();
			$('#containerRefBtn').show();
		}
	}, [search]);

	// search List inner HTML

	let searchList = searchData?.blog?.map((res, i) => {
		return (
			<div key={i} className='col-lg-6 col-md-6 mb-4'>
				<div className='mx-xl-4  bg-white mb_card_main'>
					<a href={baseVar + '/blog/' + res.blog_url} title={res.blog_url}>
						<img
							loading='lazy'
							className='mb_card_img'
							src={res.livethumbimageurl}
							width='200'
							height='200'
							alt={res.blogImageAltTag}
							title={res.blogImageTitleTag}
						/>
					</a>
					<a
						href={baseVar + '/blog/' + res.blog_url}
						title={res.blog_url}
						className='text-decoration-none mx-3'>
						<p className='mb_card_mainHead text-start mb-0 mx-3'>
							{res.blog_title}
						</p>
					</a>
					<div className='d-flex justify-content-between mx-3 '>
						<div className='mb_bottom_author text-start '>
							<p className='mb-1'>{res.author}</p>
							<p>Auditor</p>
						</div>
						<div className='text-right  mb_card_date-n-Timeout '>
							<p className='mb-1'>{res.datetime}</p>
							<p>5 Min Read</p>
						</div>
					</div>
				</div>
			</div>
		);
	});

	let BlogListData = data?.blog?.map((res, i) => {
		return (
			<div key={i} className='col-lg-6 col-md-6 mb-4'>
				<div className='mx-xl-4  bg-white mb_card_main'>
					<a href={baseVar + '/blog/' + res.blog_url} title={res.blog_url}>
						<img
							loading='lazy'
							className='mb_card_img'
							src={res.livethumbimageurl}
							width='200'
							height='200'
							alt={res.blogImageAltTag}
							title={res.blogImageTitleTag}
						/>
					</a>
					<a
						href={baseVar + '/blog/' + res.blog_url}
						title={res.blog_url}
						className='text-decoration-none mx-3'>
						<p className='mb_card_mainHead text-start mb-0 mx-3'>
							{res.blog_title}
						</p>
					</a>
					<div className='d-flex justify-content-between mx-3 '>
						<div className='mb_bottom_author text-start '>
							<p className='mb-1'>{res.author}</p>
							<p>Auditor</p>
						</div>
						<div className='text-right  mb_card_date-n-Timeout '>
							<p className='mb-1'>{res.datetime}</p>
							<p>5 Min Read</p>
						</div>
					</div>
				</div>
			</div>
		);
	});
	return (
		<div className='fade_in container px-0'>
			{data?.blog?.length > 0 && (
				<div>
					{search && (
						<div id='containerRef'>
							<div
								className='row mt-md-5 justify-content-center justify-content-md-between pt-0 mt-2'
								id='blogList w-100'>
								<div className='col-lg-8  '>
									<div className='row'>{searchList}</div>
									<div className='mb-4'>
										<p className='B_recent_details_data text-start  mt-3 ms-4'>
											Share blogs
										</p>
										<div className='text-start  mt-3 ms-4'>
											<LinkedinShareButton url={url}>
												<img
													className='me-3'
													src={icon1}
													alt='linked_in'
													title='linked_in'
												/>
											</LinkedinShareButton>
											<FacebookShareButton url={url}>
												<img
													className='me-3'
													src={icon2}
													alt='facebook'
													title='facebook'
												/>
											</FacebookShareButton>
											<TwitterShareButton url={url}>
												<img
													className='me-3'
													src={icon3}
													alt='twitter'
													title='twitter'
												/>
											</TwitterShareButton>
											<WhatsappShareButton url={url}>
												<RiWhatsappFill
													style={{ fontSize: '22px', color: '#434497' }}
												/>
											</WhatsappShareButton>
										</div>
									</div>
									<>
										<div className='d-none d-md-block'>
											<ReactPaginate
												breakLabel='...'
												nextLabel='next  >'
												pageRangeDisplayed={5}
												onPageChange={searchHandlePageClick}
												marginPagesDisplayed={3}
												pageRangeDisplayed={3}
												pageCount={searchData?.totalPage}
												previousLabel='<  previous'
												renderOnZeroPageCount={null}
												containerClassName={'pagination justify-content-center'}
												pageClassName={'page-item '}
												pageLinkClassName={'page-link'}
												previousClassName={'page-item'}
											/>
										</div>
										<div className='d-block d-md-none'>
											<ReactPaginate
												breakLabel='...'
												nextLabel='next  >'
												pageRangeDisplayed={5}
												onPageChange={searchHandlePageClick}
												marginPagesDisplayed={2}
												pageRangeDisplayed={2}
												pageCount={searchData?.totalPage}
												previousLabel='<  previous'
												renderOnZeroPageCount={null}
												containerClassName={'pagination justify-content-center'}
												pageClassName={'page-item '}
												pageLinkClassName={'page-link'}
												previousClassName={'page-item'}
											/>
										</div>
									</>
								</div>
								<div className='col-lg-4  justify-content-end'>
									<SideMenu />
								</div>
							</div>
						</div>
					)}

					{
						<div id='containerRefBtn'>
							<div className='d-flex justify-content-center'>
								<div className='fade_in_Blog fade_in'>
									<div
										className='row mt-md-5 justify-content-center justify-content-md-between pt-0 mt-2'
										id='blogList w-100'>
										<div
											className='col-lg-8 
										'>
											<div className='row'>{BlogListData}</div>

											<>
												<div className='d-block d-lg-none'>
													<div className='mb-4'>
														<p className='B_recent_details_data text-start  mt-3 ms-4'>
															Share blogs
														</p>
														<div className='text-start  mt-3 ms-4'>
															<LinkedinShareButton url={url}>
																<img
																	className='me-3'
																	src={icon1}
																	alt='linked_in'
																	title='linked_in'
																/>
															</LinkedinShareButton>
															<FacebookShareButton url={url}>
																<img
																	className='me-3'
																	src={icon2}
																	alt='facebook'
																	title='facebook'
																/>
															</FacebookShareButton>
															<TwitterShareButton url={url}>
																<img
																	className='me-3'
																	src={icon3}
																	alt='twitter'
																	title='twitter'
																/>
															</TwitterShareButton>
															<WhatsappShareButton url={url}>
																<RiWhatsappFill
																	style={{ fontSize: '22px', color: '#434497' }}
																/>
															</WhatsappShareButton>
														</div>
													</div>

													<ReactPaginate
														breakLabel='...'
														nextLabel='next  >'
														pageRangeDisplayed={2}
														onPageChange={handlePageClick}
														marginPagesDisplayed={1}
														pageRangeDisplayed={1}
														pageCount={data?.totalPage}
														previousLabel='<  previous'
														renderOnZeroPageCount={null}
														containerClassName={
															'pagination justify-content-center'
														}
														pageClassName={'page-item '}
														pageLinkClassName={'page-link'}
														previousClassName={'page-item'}
													/>
												</div>
											</>
										</div>

										<div className='col-lg-4  justify-content-end'>
											<SideMenu />
										</div>
										<div className='d-none d-lg-block'>
											<div className='shareBlog_container mt-md-4 mt-0'>
												<p className='B_recent_details_data text-start  mt-3 ms-4'>
													Share blogs
												</p>
												<div className='text-start  mt-3 ms-4'>
													<LinkedinShareButton url={url}>
														<img
															className='me-3'
															src={icon1}
															alt='linked_in'
															title='linked_in'
														/>
													</LinkedinShareButton>
													<FacebookShareButton url={url}>
														<img
															className='me-3'
															src={icon2}
															alt='facebook'
															title='facebook'
														/>
													</FacebookShareButton>
													<TwitterShareButton url={url}>
														<img
															className='me-3'
															src={icon3}
															alt='twitter'
															title='twitter'
														/>
													</TwitterShareButton>
													<WhatsappShareButton url={url}>
														<RiWhatsappFill
															style={{ fontSize: '22px', color: '#434497' }}
														/>
													</WhatsappShareButton>
												</div>
											</div>

											<ReactPaginate
												breakLabel='...'
												nextLabel='next  >'
												pageRangeDisplayed={5}
												onPageChange={handlePageClick}
												marginPagesDisplayed={3}
												pageRangeDisplayed={3}
												pageCount={data?.totalPage}
												previousLabel='<  previous'
												renderOnZeroPageCount={null}
												containerClassName={'pagination justify-content-center'}
												pageClassName={'page-item '}
												pageLinkClassName={'page-link'}
												previousClassName={'page-item'}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					}
				</div>
			)}
		</div>
	);
}

export default MoreBlog;
