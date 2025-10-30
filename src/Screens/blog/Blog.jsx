import React from 'react';
import { Row, Col } from 'react-bootstrap';
import MoreBlog from '../../components/BlogComponent/MoreBlog.jsx';
import { recentBlog, blogList } from '../../axios/axios';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { baseUrl, baseVar } from '../../Global/GlobalVariable.js';
import HeaderAnSearch from '../../components/BlogComponent/HeaderAnSearch.jsx';
import './blog.css';

function Blog() {
	const [data, setData] = useState([]);
	const [blogListData, setBlogListData] = useState([]);
	const [count, setCount] = useState(1);
	const [search, setSearch] = useState(false);
	const [searchData, setSearchData] = useState([]);
	const [searchValue, setSearchValue] = useState('');
	const [reactHide, setRecentHide] = useState(true);
	const [searchCount, setSearchCount] = useState(1);

	const url = 'https://www.eauditoroffice.com/blog/' + data?.blog_url;

	const fb_img = data?.liveimageurl;

	let recentBlogApi;

	var value = '';

	const rencentBlogFn = async () => {
		await recentBlog().then((res) => {
			setData(res.data[0]);
		});
		await blogList({ count }).then((res) => {
			if (res) {
				setBlogListData(res?.data);
			}
		});

		recentBlogApi = false;
	};

	const handlePageClick = (data) => {
		setCount(data.selected + 1);
	};

	const searchHandlePageClick = (data) => {
		setSearchCount(data.selected + 1);
	};

	useEffect(() => {
		rencentBlogFn();

		return () => {
			recentBlogApi = true;
		};
	}, [count]);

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

	return (
		<div className='fade_in container px-3'>
			<div className='mt-md-5 pt-lg-5 pt-md-3 pt-5 mt-sm-5'>
				<HeaderAnSearch searchInput={searchInput} reactHide={reactHide} />
				{reactHide && (
					<>
						<Row>
							<Col lg={6} md={12} sm={12}>
								<div>
									<a
										href={baseVar + '/blog/' + data?.blog_url}
										title='Recently Posted'>
										<img
											className='b_recently_posted_img'
											src={data?.liveimageurl?.replaceAll(' ', '%20') || ' '}
											alt={'Recently Posted' || data?.blogImageAltTag}
											title={data?.blogImageTitleTag}
											width='626px'
											height='395px'
										/>
									</a>
								</div>
							</Col>
							<Col lg={5} md={11} sm={12}>
								<div className='text-start ms-md-3 mt-md-4 '>
									<div className='d-flex justify-content-between mt-4 mt-md-0'>
										<p className='B_recent_details_data'>
											<span className='B_latest_news'>Latest News </span>
											&nbsp; - &nbsp;
											{data?.datetime}
										</p>
										<p className='B_recent_details_readTimeout'>5 Min Read</p>
									</div>
									<a
										className='text-decoration-none'
										href={baseVar + '/blog/' + data.blog_url}
										title={data?.blog_title}>
										<h2 className='B_recent_details_mainHead mt-md-3 mt-2'>
											{data?.blog_title}
										</h2>
									</a>

									<p className='B_recent_details_desc mt-md-4 '>
										{data?.Description}
									</p>
									<p className='B_recent_details_published mt-md-4 mt-lg-5 mt-2'>
										By {data?.author}
									</p>
								</div>
							</Col>
						</Row>
						<hr className='mt-md-4 mt-lg-5' />
					</>
				)}
			</div>
			{blogListData ? (
				data && (
					<MoreBlog
						fb_img={fb_img}
						url={url}
						reactHide={reactHide}
						count={count}
						search={search}
						data={blogListData}
						searchData={searchData}
						handlePageClick={handlePageClick}
						searchHandlePageClick={searchHandlePageClick}
					/>
				)
			) : (
				<p>Loading..</p>
			)}
		</div>
	);
}

export default Blog;
