import { body } from 'express-validator';

const userRegisterValidator = () => {
    return [
        body('email').notEmpty().withMessage('please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('username').notEmpty().withMessage('Please provide a username').isLength({ min: 4 }).withMessage('at least provide 4 character long username').toLowerCase(),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters'),
        body('phone').trim().notEmpty().withMessage('Phone number is required').isMobilePhone('any').withMessage('Invalid phone number'),
    ]
};

const userLoginValidator = () => {
    return [
        body('email').notEmpty().withMessage('please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters'),
    ]
}

const userForgotPasswordValidator =() => {
    return [
        body('email').trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please provide the correct email")
    ]
}

export { userRegisterValidator, userLoginValidator, userForgotPasswordValidator };