const Joi = require("joi");
const db = require("../models");
const responseHandler = require("../library/responseTemplate");

exports.createInquiry = async (req, res) => {
  try {
    // Joi Validation schema
const schema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  phoneNumber: Joi.string().pattern(/^[0-9]{10}$/).required(),
  organization: Joi.string().allow(null, ""),
  subject: Joi.string().min(3).max(100).required(),
  message: Joi.string().allow(null, ""),
});

    //  Validate request body
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.json(
        responseHandler(
          0,
          400,
          "Validation Error",
          error.details.map((err) => err.message)
        )
      );
    }

    //  Insert into DB
    const inquiry = await db.Inquiry.create(value);

    return res.json(
      responseHandler(1, 201, "Inquiry created successfully", inquiry)
    );
  } catch (err) {
    console.error("Error in createInquiry:", err);
    return res.json(responseHandler(0, 500, "Internal server error"));
  }
};

