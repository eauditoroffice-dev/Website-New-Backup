import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import ProtectedRoutes from './ProtectedRoutes.jsx';
import { serviceList, metaTagBlog, blogListnewD } from '../axios/axios.js';
import { metaTag } from '../axios/axios.js';
import { Helmet } from 'react-helmet';
import { dataOne } from '../staticMenu.js';
import PageRedirection from './PageRedirection.jsx';
import { Suspense } from 'react';
import { FaWhatsapp } from "react-icons/fa";

const Navbars = React.lazy(() => import('../components/Navbar/Navbar.jsx'));
const Footer = React.lazy(() => import('../components/Footer/Footer.jsx'));
const Home = React.lazy(() => import('../Screens/Home/Home.jsx'));
const Service = React.lazy(() => import('../Screens/service/Service.jsx'));
const Contact = React.lazy(() => import('../Screens/contact/Contact.jsx'));
const PrivacyPolicy = React.lazy(() =>
	import('../Screens/privacyPolicy/PrivacyPolicy.jsx')
);
const Blog = React.lazy(() => import('../Screens/blog/Blog.jsx'));
const BlogDetails = React.lazy(() => import('../Screens/blog/BlogDetails.jsx'));
const Sitemap = React.lazy(() => import('../Screens/sitemap/Sitemap.jsx'));
const AboutUs = React.lazy(() => import('../Screens/aboutUs/AboutUs.jsx'));
const CategoryList = React.lazy(() =>
	import('../Screens/blog/CategoryList.jsx')
);

function Router() {
	const [dataList, setDataList] = useState(dataOne);
	const [meta, setMeta] = useState();
	const [blogMeta, setBlogMeta] = useState([]);
	const [blogData, setBlogData] = useState([]);
	const [scrollTop, setScrollTop] = useState(false);

	var oldScrollY = window.scrollY;

	var urlEndPoint = window.location.href.split('/');

	var id = urlEndPoint[urlEndPoint.length - 1];

	const serviceListapi = async () => {
		await serviceList().then((res) => {
			setDataList(res.data);
		});
	};

	const data = async () => {
		try {
			await metaTag(id).then((res) => {
				setMeta(res);
			});
			if (id === '' || id === 'home') {
				await blogListnewD().then((res) => setBlogData(res.data));
			}
		} catch (err) {
			if (id) {
				await metaTagBlog({ id }).then((res) => setBlogMeta(res.data));
			}
		}
	};

	useEffect(() => {
		window.onload = () => {
			serviceListapi();
			window.onscroll = function (e) {
				if (oldScrollY < window.scrollY) {
					setScrollTop(true);
				} else {
					setScrollTop(true);
				}
				oldScrollY = window.scrollY;
			};
		};
	}, [id]);

	useEffect(() => {
		if (scrollTop === true) data();
	}, [scrollTop]);

	let routes = (
		<BrowserRouter>
			<div>
				<a
					style={{ color: "white" }}
					href="https://api.whatsapp.com/send?phone=919952123233&text=Hello "
					className="float"
					target="_blank"
					rel="noopener noreferrer"
				>
					<FaWhatsapp className="my-float ml-4" />
				</a>
			</div>
			<Navbars data={dataList} />
			<Helmet>
				<link rel='canonical' href={window.location.href} />
			</Helmet>
			{blogMeta && (
				<Helmet>
					<meta name='robots' content='index, follow' />
					<title>{blogMeta.service_title}</title>
					<meta name='description' content={blogMeta.meta_desc} />
					<meta name='author' content='Eauditor Office' />
					<meta property='og:title' content={blogMeta.service_title} />
					<meta property='og:description' content={blogMeta.meta_desc} />
					<meta property='og:image' content={blogMeta.ogImagePath} />
					<link rel='canonical' href={window.location.href} />
				</Helmet>
			)}
			{meta && (
				<Helmet>
					<meta name='robots' content='index, follow' />
					<title>{meta.service_title}</title>
					<meta name='description' content={meta.meta_desc} />
					<meta name='author' content='Eauditor Office' />
					<meta property='og:title' content={meta.service_title} />
					<meta property='og:description' content={meta.meta_desc} />
					<meta property='og:image' content={meta.ogImagePath} />
					<link rel='canonical' href={window.location.href} />
				</Helmet>
			)}
			<ToastContainer />
			<Routes>
				<Route
					path='/'
					element={<Home data={blogData} scrollTop={scrollTop} />}
				/>
				<Route path='/contact-us' element={<Contact />} />
				<Route path=':id' element={<Service />} />
				<Route path='*' element={<PageRedirection />} />
				<Route path='/404' element={<ProtectedRoutes />} />
				<Route path='/privacy-policy' element={<PrivacyPolicy />} />
				<Route path='/about-us' element={<AboutUs />} />
				<Route path='/blog' element={<Blog />} />{' '}
				<Route path='/blog/:id' element={<BlogDetails />} />
				<Route path='/sitemap.html' element={<Sitemap />} />
				<Route path='/blog/category/:id' element={<CategoryList />} />
			</Routes>
			<Footer data={dataList} />
		</BrowserRouter>
	);

	return (
		<>
			<Suspense
				fallback={
					<h1 className='justify-content-center align-items-center vh-100 d-flex'>
						Loading...
					</h1>
				}>
				{routes}
			</Suspense>
		</>
	);
}

export default Router;
