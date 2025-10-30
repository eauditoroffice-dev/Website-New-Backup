import React from 'react';
import ReactPaginate from 'react-paginate';
import { baseUrl, baseVar, CategoriesBase } from '../../Global/GlobalVariable';
import { useState } from 'react';
import { blogCommon, categoryList } from '../../axios/axios';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import HeaderAnSearch from '../../components/BlogComponent/HeaderAnSearch.jsx';
import axios from 'axios';
import SideMenu from '../../components/BlogComponent/SideMenu.jsx';
import {
	FacebookShareButton,
	LinkedinShareButton,
	TwitterShareButton,
	WhatsappShareButton,
} from 'react-share';
import { RiWhatsappFill } from 'react-icons/ri';
import './blog.css';
import { imgUrl } from '../../Global/GlobalVariable';

var icon1 = '/static/media/linkedin_b.png';
var icon2 = '/static/media/facebook_b.png';
var icon3 = '/static/media/twitter_b.png';

function CategoryList() {
	const [articlesData, setArticleData] = useState([]);
	const [searchValue, setSearchValue] = useState('');
	const [reactHide, setRecentHide] = useState(true);
	const [searchCount, setSearchCount] = useState(1);
	const [search, setSearch] = useState(false);
	const [searchData, setSearchData] = useState([]);
	const [headName, setHeadName] = useState('');

	var urlEndPoint = window.location.href.split('/');

	var idParams = urlEndPoint[urlEndPoint.length - 1];

	const url = 'http://www.eauditoroffice.com/blog/' + idParams;

	let recentValue = '';

	var value = '';

	const { id } = useParams();

	// category List api and Fn

	const categoryClickedFn = async () => {
		localStorage.setItem('Category_id', id);

		recentValue = '&category_url=' + localStorage.getItem('Category_id');

		let getPageCount = localStorage.getItem('page_count');

		let getCategoryName = '&url=' + id;

		await categoryList(recentValue, getPageCount).then((res) => {
			setArticleData(res?.data);
		});
		await blogCommon(CategoriesBase, getCategoryName).then((res) => {
			setHeadName(res?.data?.data?.category);
		});
	};

	const myhandlePageClick = (data) => {
		if (data) {
			localStorage.setItem('page_count', data.selected + 1);
		}
		categoryClickedFn();
	};

	const searchHandlePageClick = (data) => {
		setSearchCount(data.selected + 1);
	};

	useEffect(() => {
		localStorage.setItem('page_count', 0);
		categoryClickedFn();
	}, [id]);

	// category List api and end

	// search input box fn

	const searchInput = async (e) => {
		value = e.target.value;
		if (value !== '') {
			setSearch(true);
			setSearchValue(value);
			setRecentHide(false);
		} else {
			setSearch(false);
			setRecentHide(true);
			setSearchValue('');
			setSearchCount(1);
		}
	};

	useEffect(() => {
		const searchApi = async () => {
			if (searchValue !== '') {
				await axios
					.get(
						`${baseUrl}/blogListSearch?page=${searchCount}&search=${searchValue}`
					)
					.then((res) => {
						setSearchData(res.data);
					});
			}
		};
		searchApi();
	}, [searchCount, searchValue]);

	// end search input box fn

	let articles = articlesData?.blog?.map((res, i) => {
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

	// search List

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

	return (
		<div className='fade_in container px-3'>
			<div className='mt-md-5 pt-lg-5 pt-md-3 pt-5 mt-sm-5'>
				<HeaderAnSearch
					searchInput={searchInput}
					reactHide={reactHide}
					headName={headName}
				/>
				{search ? (
					<div id='containerRef'>
						<div
							className='row mt-md-5 justify-content-center justify-content-md-between pt-0 mt-2'
							id='blogList w-100'>
							<div className='col-lg-8'>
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
				) : (
					<div id='containerRefBtn'>
						<div className='d-flex justify-content-center'>
							<div className='fade_in_Blog fade_in'>
								<div
									className='row mt-md-5 justify-content-center justify-content-md-between pt-0 mt-2'
									id='blogList w-100'>
									<div className='col-lg-8'>
										<div className='row'>{articles}</div>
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
													onPageChange={myhandlePageClick}
													marginPagesDisplayed={3}
													pageRangeDisplayed={3}
													pageCount={articlesData.totalPage}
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
											<div className='d-block d-md-none'>
												<ReactPaginate
													breakLabel='...'
													nextLabel='next  >'
													pageRangeDisplayed={5}
													onPageChange={myhandlePageClick}
													marginPagesDisplayed={2}
													pageRangeDisplayed={2}
													pageCount={articlesData.totalPage}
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
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}

export default CategoryList;
