import React, { lazy, useState } from 'react';
import './home.css';
import { Container } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import Banner from '../../components/HomeComponent/Banner.jsx';
import TimeLine from '../../components/HomeComponent/TimeLine.jsx';
import TabViewContainer from '../../components/HomeComponent/TabViewContainer.jsx';
import ContentTwo from '../../components/HomeComponent/CardContainer.jsx';
import TabSectionScroll from '../../components/HomeComponent/TabSectionScroll.jsx';
import BlogComp from '../../components/moreBlog/BlogComp.jsx';
import Reviews from '../../components/HomeComponent/Reviews.jsx';
const CarouselCard = lazy(() =>
	import('../../components/HomeComponent/CarouselCard.jsx')
);

function Home({ data, scrollTop }) {
	console.log(scrollTop);
	return (
		<>
			<Helmet>
				<script type='application/ld+json'>
					{`
          {
            "@context": "https://schema.org/",
            "@type": "WebSite",
            "name": "eAuditor Office",
            "url": "https://www.eauditoroffice.com/",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.eauditoroffice.com/search?k={search_term_string}{search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        `}
				</script>
				<meta name='robots' content='index, follow' />
			</Helmet>
			<Helmet>
				<script type='application/ld+json' defer>
					{JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'Organization',
						name: 'eAuditor Office',
						url: 'https://www.eauditoroffice.com/',
						logo: 'https://www.eauditoroffice.com/assets/images/e-auditor-logo.png',
						contactPoint: {
							'@type': 'ContactPoint',
							telephone: '+91 96297 34296',
							contactType: 'customer service',
							contactOption: 'TollFree',
							areaServed: 'IN',
							availableLanguage: ['en', 'Hindi'],
						},
						sameAs: [
							'https://www.facebook.com/eauditoroffice',
							'https://twitter.com/eauditoroffice/',
							'https://www.instagram.com/eauditoroffice/',
							'https://www.youtube.com/c/eAuditorOfficePrivateLimited',
							'https://www.linkedin.com/company/e-auditor-office',
						],
					})}
				</script>
			</Helmet>{' '}
			<div className='fade_in M_1 pt-4 mt-4 '>
				<Banner />
				{/* <Reviews/> */}
				<ContentTwo />
				<TabSectionScroll />
				<TabViewContainer />
				<TimeLine />
				<CarouselCard />
				{data ? (
					<div className='c2_c1_main mt-4'>
						<div className='C_2 mb-5 pb-lg-4'>
							<Container>
								{scrollTop && (
									<>
										<h2 className='H_2 mt-4'>Blog</h2>
										<BlogComp data={data} />
									</>
								)}
							</Container>
						</div>
					</div>
				) : (
					console.log('e')
				)}
			</div>
		</>
	);
}

export default Home;
