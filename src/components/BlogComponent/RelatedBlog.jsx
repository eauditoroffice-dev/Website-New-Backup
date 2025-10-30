import React, { useRef, useEffect, useState } from 'react';
import { baseVar } from '../../Global/GlobalVariable';

function RelatedBlog({ countFn, data, count }) {
	const [btnState, setBtnState] = useState(true);

	const containerRef = useRef(null);

	var renderTime = false;

	let blogDataList;

	let blogDL;

	const BlogListFn = (finalData) => {
		blogDL = finalData?.blog.map((res, i) => {
			let imgBlog = res.livethumbimageurl.replaceAll(' ', '%20');
			return (
				`<div lg={4} md={6} sm={10} class="col-lg-4 col-md-6 col-12 mt-lg-3 mt-2 mb-lg-5 d-flex mt-4" key={` +
				i +
				`}>
          <Card class="mx-md-4  bg-white mb_card_main">
          <a href="` +
				baseVar +
				`/blog/` +
				res.blog_url +
				`"title="` +
				res.blog_title +
				`">
            <img
              class="mb_card_img"
              src=` +
				imgBlog +
				`
              width="200"
              height="200"
              alt="` +
				res.blogImageAltTag +
				` "title="` +
				res.blogImageTitleTag +
				`"
            /></a>
            <a href="` +
				baseVar +
				`/blog/` +
				res.blog_url +
				`"title="` +
				res.blog_title +
				`" class="text-decoration-none mx-3">
            <p class="mb_card_mainHead text-start mb-0 mx-3">` +
				res.blog_title +
				`            </p></a>
			<div class="d-flex justify-content-between mx-3 ">
            <div class="mb_bottom_author text-start ">
              <p class="mb-1">` +
				res.author +
				`</p>
              <p>Auditor</p>
            </div> 
			<div class="text-right  mb_card_date-n-Timeout ">
              <p class="mb-1" >` +
				res.datetime +
				`
              </p>
              <p >5 Min Read</p>
            </div>
			</div>
          </Card>
        </div>`
			);
		});
		blogDataList =
			`<div class="row mt-md-3 justify-content-center justify-content-md-start pt-0 mt-2" id="blogList">` +
			blogDL +
			`</div>`;
	};

	async function addPost() {
		countFn();
		var finalData = await data;
		BlogListFn(finalData);
		ButtonFn(finalData);
		let finalBlogList = blogDataList.replaceAll(',', '');
		const postNode = document.createElement('div');
		postNode.innerHTML = finalBlogList;
		containerRef.current.appendChild(postNode);
	}

	const loadMoreFn = async () => {
		if (renderTime) {
			document.getElementById('atag').click();
			renderTime = false;
		}
	};

	const ButtonFn = (finalData) => {
		if (finalData.totalPage > 1) {
			setBtnState(true);
		} else {
			setBtnState(false);
		}
		if (count >= finalData.totalPage) {
			setBtnState(false);
		}
	};

	useEffect(() => {
		renderTime = true;
		setTimeout(loadMoreFn, 2000);
	}, []);

	return (
		<div className='fade_in container mt-4 mt-lg-5'>
			<div className='B_MoreBlog_mainHeading'>
				More related articles for you
			</div>
			<div id='containerRef' ref={containerRef}></div>
			<div className='d-flex justify-content-center' id='containerRefBtn'>
				{btnState && (
					<button
						className='mt-lg-5 mt-5 mb-0  my-4 c1_c1_btn'
						type='button'
						onClick={addPost}
						id='atag'>
						Load More Blogs
					</button>
				)}
			</div>
		</div>
	);
}

export default RelatedBlog;
