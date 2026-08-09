import {body} from "express-validator";

const organizerRegisterValidator = () =>{
    return [
        body("email").notEmpty().withMessage('please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('organizerName').notEmpty().withMessage('Please provide a Organizer name').isLength({ min: 4 }).withMessage('at least provide 4 character long organizer name'),
        body("organizationName").notEmpty().withMessage("Please provide a Organization name"),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters'),
        body("mobileNo").notEmpty().withMessage("Please Provide a valid mobile number").matches(/^[0-9]{10}$/).withMessage("mobile no. can be only 10 digit. check your number.")
    ]
}

const organizerLoginValidator = () => {
    return [
        body("email").notEmpty().withMessage('please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters')
    ]
}

export {organizerRegisterValidator, organizerLoginValidator};