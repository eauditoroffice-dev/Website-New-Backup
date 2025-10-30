import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';
import { imgUrl } from '../../Global/GlobalVariable';

var C2_card_2 = '/static/media/we-process-card.svg';
var card1 = '/static/media/we-collect-card.svg';
var card3 = "/static/media/we-deliver-card.svg";

function content_2() {
	return (
		<div className='c2_c1_main '>
			<div className='C_2'>
				<Container>
					<h2 className='H_2 mt-4'>How we work?</h2>
					<Row className='C_2_card w-100 m-0'>
						<Col className='c2_card_col' xs={10} lg={3}>
							<Card style={{ background: ' #F7F7F8', alignItems: 'center' }}>
								<Card.Img
									loading='lazy'
									className='c2_img'
									src={card1}
									width='276'
									height='258'
									alt='We Collect Documents'
									title='We Collect Documents'
								/>{' '}
								<p className='c2_p1 mb-0'>We Collect Documents</p>
								<p className='c2_p2 pt-lg-2'>
									We collect necessary
									<br /> documents from you to
									<br /> initiate the process.{' '}
								</p>
							</Card>
						</Col>
						<Col
							className='c2_card_col custom_marg col-cart-design-3'
							xs={10}
							lg={3}>
							<Card style={{ background: ' #F7F7F8', alignItems: 'center' }}>
								<Card.Img
									loading='lazy'
									className='c2_img'
									variant='top'
									src={C2_card_2}
									width='276'
									height='258'
									alt='We Process'
									title='We Process'
								/>
								<p className='c2_p1 mb-0'>We Process</p>
								<p className='c2_p2 pt-lg-2'>
									Process the documents
									<br /> and we communicate with
									<br /> government bodies.
								</p>
							</Card>
						</Col>
						<Col className='c2_card_col col-cart-design-2' xs={10} lg={3}>
							<Card style={{ background: ' #F7F7F8', alignItems: 'center' }}>
								<Card.Img
									loading='lazy'
									className='c2_img'
									variant='top'
									src={card3}
									width='276'
									height='258'
									alt='We Deliver'
									title='We Deliver'
								/>
								<p className='c2_p1 mb-0'>We Deliver</p>
								<p className='c2_p2 pt-lg-2'>
									After successfully processing
									<br />
									your documents, we will
									<br />
									communicate the deliverables
								</p>
							</Card>
						</Col>
					</Row>
				</Container>
			</div>
		</div>
	);
}

export default content_2;
