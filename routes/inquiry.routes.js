const express = require('express');
const inquiryController = require('../controller/inquiryController');

const inquiryRouter = express.Router();


inquiryRouter.post("/inquiryform",inquiryController.createInquiry)


module.exports = inquiryRouter