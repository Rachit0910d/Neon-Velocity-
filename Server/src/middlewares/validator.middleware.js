import {validationResult} from 'express-validator';
import { ApiError } from '../utils/api-errors.js';

export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if(errors.isEmpty()){
        return next();
    }

    const extractedArray = [];

    errors.array().forEach((err) => extractedArray.push({
        field: err.path,
        message: err.msg,
        value: err.value
    }));

    console.log(extractedArray);

    throw new ApiError(422, "Validation failed! Check the errors array for details", extractedArray);
}
