import Joi from 'joi';

const addSchoolSchema = Joi.object({
  name: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'School name is required',
    }),
  
  address: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'Address is required',
    }),
  
  latitude: Joi.number()
    .min(-90)
    .max(90)
    .required()
    .messages({
      'number.base': 'Latitude must be a valid number',
      'number.min': 'Latitude must be between -90 and 90 degrees',
      'number.max': 'Latitude must be between -90 and 90 degrees',
      'any.required': 'Latitude is required'
    }),
  
  longitude: Joi.number()
    .min(-180)
    .max(180)
    .required()
    .messages({
      'number.base': 'Longitude must be a valid number',
      'number.min': 'Longitude must be between -180 and 180 degrees',
      'number.max': 'Longitude must be between -180 and 180 degrees',
      'any.required': 'Longitude is required'
    })
});

const listSchoolsSchema = Joi.object({
  latitude: Joi.number()
    .min(-90)
    .max(90)
    .required()
    .messages({
      'number.base': 'User latitude must be a valid number',
      'number.min': 'User latitude must be between -90 and 90 degrees',
      'number.max': 'User latitude must be between -90 and 90 degrees',
      'any.required': 'User latitude is required'
    }),
  
  longitude: Joi.number()
    .min(-180)
    .max(180)
    .required()
    .messages({
      'number.base': 'User longitude must be a valid number',
      'number.min': 'User longitude must be between -180 and 180 degrees',
      'number.max': 'User longitude must be between -180 and 180 degrees',
      'any.required': 'User longitude is required'
    }),
});

export default {
  addSchoolSchema,
  listSchoolsSchema
};