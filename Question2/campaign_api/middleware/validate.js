const Joi = require("joi");

const campaignSchema = Joi.object({
  name: Joi.string().required(),
  budget: Joi.number().positive().required(),
  status: Joi.string().valid("active", "paused").required(),
  start_date: Joi.date().optional(),
  end_date: Joi.date().optional()
});

exports.validateCampaign = (req, res, next) => {
  const { error } = campaignSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
};
