const express = require('express');
const path = require('path');
const fs = require('fs');
const prerender = require('prerender-node');
const http = require('http');

// const http = require('https');

var hostName = 'admin.eauditoroffice.com';

// var hostName = 'admin.eauditoroffice.com';

var FrontPath = '/api';

const PORT = 5000;

const app = express();

app.use(prerender.set('prerenderToken', 'ssYDtbEtNmfU2cNF6eJy'));

const home = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=home`,
	method: 'GET',
};

const contactUs = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=contact-us`,
	method: 'GET',
};
const privacyPolicy = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=privacy-policy`,
	method: 'GET',
};
const aboutUs = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=about-us`,
	method: 'GET',
};
const siteMap = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=sitemap.html`,
	method: 'GET',
};
const blog = {
	hostname: hostName,
	path: `${FrontPath}/GetMetaData?url=blog`,
	method: 'GET',
};

app.get('/', (req, res) => {
	const request = http.request(home, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/about-us', (req, res) => {
	const request = http.request(aboutUs, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/sitemap.html', (req, res) => {
	const request = http.request(siteMap, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/blog', (req, res) => {
	const request = http.request(blog, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/contact-us', (req, res) => {
	const request = http.request(contactUs, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/privacy-policy', (req, res) => {
	const request = http.request(privacyPolicy, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);
			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});
	console.log(request, 'request');

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/:id', (req, res) => {
	console.log(req.params.id);
	const serviceDetails = {
		hostname: hostName,
		path: `${FrontPath}/GetServiceMeta?url=${req.params.id}`,
		method: 'GET',
	};
	const request = http.request(serviceDetails, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);

			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/blog/:id', (req, res) => {
	const blogDetails = {
		hostname: hostName,
		path: `${FrontPath}/blogServiceMeta?url1=${req.params.id}`,
		method: 'GET',
	};
	const request = http.request(blogDetails, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);

			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				console.log(data);

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(/__TITLE__/g, dataAssigned.service_title)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.get('/blog/category/:id', (req, res) => {
	const blogDetails = {
		hostname: hostName,
		path: `${FrontPath}/blogServiceMeta?url=${req.params.id}`,
		method: 'GET',
	};
	const request = http.request(blogDetails, (response) => {
		let data1 = '';

		response.on('data', (chunk) => {
			data1 += chunk;
		});

		response.on('end', () => {
			let dataAssigned = JSON.parse(data1);

			const filePath = path.resolve(__dirname, './build', 'index.html');
			fs.readFile(filePath, 'utf8', (err, data) => {
				if (err) {
					return console.log(err);
				}

				data = data
					.replace(/__ROBOTS__/g, 'follow')
					.replace(
						/__TITLE__/g,
						dataAssigned.service_title === undefined
							? 'Category'
							: dataAssigned.service_title
					)
					.replace(/__DESCRIPTION__/g, dataAssigned.meta_desc)
					.replace(/__OGPATH__/g, dataAssigned.ogImagePath)
					.replace(/__MODIFIEDDATE__/g, dataAssigned?.updated_at_formated);

				res.send(data);
			});
		});
	});

	request.on('error', (error) => {
		console.error(error);
	});

	// request.write(JSON.stringify(data));
	request.end();
});

app.use(express.static(path.resolve(__dirname, './build')));

// Handles any requests that don't match the above

// app.get('/dist/:filename', (req, res) => {
// 	const { filename } = req.params;
// 	res.sendFile(path.join(__dirname, 'dist', filename));
// });

// app.get('/blog/dist/:filename', (req, res) => {
// 	const { filename } = req.params;
// 	res.sendFile(path.join(__dirname, 'dist', filename));
// });

// app.get('/blog/category/dist/:filename', (req, res) => {
// 	const { filename } = req.params;
// 	res.sendFile(path.join(__dirname, 'dist', filename));
// });

// app.get('/dist/dist/:filename', (req, res) => {
// 	const { filename } = req.params;
// 	res.sendFile(path.join(__dirname, 'dist', filename));
// });

// app.get('/dist', (req, res) => {
// 	const { filename } = req.params;
// 	res.sendFile(path.join(__dirname, 'dist', filename));
// });
// app.use(express.static(path.resolve(__dirname, './build')));

app.listen(PORT, () => {
	console.log(`Server is listening on port ${PORT}`);
});
