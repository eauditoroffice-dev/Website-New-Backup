import React from 'react'
import Carousel from 'react-multi-carousel';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import 'react-multi-carousel/lib/styles.css';
import { baseVar, imgUrl } from '../../Global/GlobalVariable';

var img1 = '/static/media/cc_1.png';
var img2 = '/static/media/cc_img2.png';
var img3 = '/static/media/cc_img3.png';
var img4 = '/static/media/cc_img4.png';
var img5 = '/static/media/cc_img5.png';
var img6 = '/static/media/cc_img6.png';
var img7 = '/static/media/cc_img7.png';
var img8 = '/static/media/cc_img8.png';
var img9 = '/static/media/cc_img9.png';
var googleLogo = '/static/media/google_logo.png';
var star = '/static/media/full_star.png';

function Reviews() {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 3000, min: 1200 },
            items: 3,
            slidesToSlide: 1, // optional, default to 1.
        },
        desktop: {
            breakpoint: { max: 1200, min: 1000 },
            items: 2,
            slidesToSlide: 1, // optional, default to 1.
        },
        tablet: {
            breakpoint: { max: 1000, min: 464 },
            items: 1,
            slidesToSlide: 1, // optional, default to 1.
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1,
            slidesToSlide: 1, // optional, default to 1.
        },
    };
  return (
    <div id='card_carosoul' className='c6_subMain mb-md-5 mb-0'>
                    <h2 className='c7_c1_p1 my-5'>Our Happy Customers</h2>
                    <Carousel
                        className=''
                        responsive={responsive}
                        autoPlay={false}
                        infinite={false}
                        keyBoardControl={true}
                        itemClass='carousel-item-padding-40-px'>
                        <a
                            title='Famitha Usman '
                            href='https://g.co/kgs/2DQWLW'
                            className='c6_c1_cardMain justify-content-center d-flex  text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img1}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Famitha Usman </p>
                                            <p className='cc_card_subHea'>Proprietor</p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            Approached them for MSME registration, they have done within
                                            24 hours, amazed by the excellent service. Would recommend
                                            highly👍
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none'
                                            href={baseVar + '/sole-proprietorship-registration'}
                                            title='sole-proprietorship-registration'>
                                            Explore more about Proprietorship Registration
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='kumaresan p'
                            href='https://g.co/kgs/mT7kyw'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        {' '}
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img2}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>kumaresan P,</p>
                                            <p className='cc_card_subHea'>
                                                Director , Net plant technologies private limited
                                            </p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            First of all I am very happy to register my private limited
                                            by e auditor office team. Auditor Mr. Satheesh sir, helped
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/mT7kyw'>
                                                read more
                                            </a>
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none'
                                            href={baseVar + '/private-limited-company-registration'}
                                            title='private-limited-company-registration'>
                                            Explore more about PVT Ltd Registration
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Subramani Gopalsamy'
                            href='https://g.co/kgs/vgXD9N'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img3}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Subramani Gopalsamy,</p>
                                            <p className='cc_card_subHea'>
                                                Director, CROPOGEN (OPC) PRIVATE LIMITED
                                            </p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            The eAuditor team has professional skills with current
                                            knowledge and the experienced reality of ever-changing
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/vgXD9N'>
                                                read more
                                            </a>{' '}
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none'
                                            href={baseVar + '/one-person-company-registration'}
                                            title='one-person-company-registration'>
                                            Explore more about (OPC) PVT Ltd Registration
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Vijay Prasaad'
                            href='https://g.co/kgs/AFkFWf'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img4}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Vijay Prasaad</p>
                                            <p className='cc_card_subHea'>Salaried Employee</p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            I have been filing my IT tax returns for more than five
                                            years. It has been a great experience doing business with
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/AFkFWf'>
                                                read more
                                            </a>
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/income-tax-returns-filing'}
                                            title='Explore more about Income tax return filing'>
                                            Explore more about Income tax return filing
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Navaneetha Krishnan'
                            href='https://goo.gl/maps/naDXtzCsFjFaQUZs7'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img5}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Navaneetha Krishnan</p>
                                            <p className='cc_card_subHea'>Salaried Employee </p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            The staff is so nice and friendly that they are simplifying
                                            the ITR process. Additionally, they are recommending
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://goo.gl/maps/naDXtzCsFjFaQUZs7'>
                                                read more
                                            </a>{' '}
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/income-tax-returns-filing'}
                                            title='income-tax-returns-filing'>
                                            Explore more about Income tax return filing{' '}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Parag Jumde,'
                            href='https://g.co/kgs/QrJwST'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img6}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Parag Jumde,</p>
                                            <p className='cc_card_subHea'>
                                                Director, Ozone wash private limited
                                            </p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            I am very happy to such company who takes care of my all
                                            compliance issues under one roof.one stop solution.founder
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/QrJwST'>
                                                read more
                                            </a>
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/private-limited-company-registration'}
                                            title='private-limited-company-registration'>
                                            Explore more about PVT Ltd Registration
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Bhupendra Mourya'
                            href='https://g.co/kgs/nXdXE8'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img7}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Bhupendra Mourya</p>
                                            <p className='cc_card_subHea'>Director</p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                alt='eauditor Office'
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            I got a good professional consultation regarding Startup
                                            India Registrations, funding, grants and post-incorporation
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/nXdXE8'>
                                                read more
                                            </a>{' '}
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/virtual-cfo-services'}
                                            title='virtual-cfo-services'>
                                            Explore more about Virtual CFO Services
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Raju Desai'
                            href='https://g.co/kgs/9TXMbf'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img8}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Raju Desai</p>
                                            <p className='cc_card_subHea'>Managing Director</p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                width=''
                                                height='auto'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                alt='eauditor Office'
                                                title='eauditor Office'
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            Best Auditor Office in coimbatore. My Company registration &
                                            post incorporation full package solution were take care in a
                                            <a
                                                className='ms-1'
                                                title='read more'
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                href='https://g.co/kgs/9TXMbf'>
                                                read more
                                            </a>
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/private-limited-roc-filing'}
                                            title='private-limited-roc-filing'>
                                            Explore more about PVT LTD ROC Compliance
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                        <a
                            title='Bandi Madhu'
                            href='https://g.co/kgs/3ALpoU'
                            className='c6_c1_cardMain justify-content-center d-flex text-decoration-none'
                            target='_blank'
                            rel='noopener noreferrer'>
                            <div className='c7_c1_card'>
                                <div className='  '>
                                    <div className='d-flex text-start'>
                                        <img
                                            loading='lazy'
                                            style={{ width: '52px', height: '52px' }}
                                            src={img9}
                                            alt='eauditor office'
                                            className='img-fluid  me-3'
                                            width='52'
                                            height='52'
                                            title='eauditor office'></img>
    
                                        <div>
                                            <p className='c7_c1_p2 mb-0'>Bandi Madhu,</p>
                                            <p className='cc_card_subHea'>Founder</p>
                                        </div>
                                    </div>
    
                                    <div className='mt-1 text-start'>
                                        <div className='d-flex'>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                style={{ width: '22px', height: '22px' }}
                                                src={googleLogo}
                                                alt='eauditor Office'
                                                className='img-fluid  me-3'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'></img>
                                            <img
                                                loading='lazy'
                                                src={star}
                                                className='me-2'
                                                alt='eauditor Office'
                                                width='22'
                                                height='22'
                                                title='eauditor Office'></img>
                                        </div>
                                        <p className='c7_c1_p3 mt-3'>
                                            Nice Audit company for all the compliances even suggestions
                                            and guidance.
                                        </p>
                                        <a
                                            className='cc_service_link text-decoration-none '
                                            href={baseVar + '/private-limited-roc-filing'}
                                            title='private-limited-roc-filing'>
                                            Explore more about PVT LTD ROC Compliance
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </Carousel>
                </div>
  )
}

export default Reviews