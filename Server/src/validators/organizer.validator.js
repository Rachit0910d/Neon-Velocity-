import {body} from "express-validator";

const organizerRegisterValidator = () => {
    return [
        body("email").notEmpty().withMessage('Please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('organizerName').notEmpty().withMessage('Please provide an Organizer name').isLength({ min: 4 }).withMessage('Organizer name must be at least 4 characters long'),
        body("organizationName").notEmpty().withMessage("Please provide an Organization name"),
        body("country").notEmpty().withMessage("Please provide a Country"),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters'),
        body("mobileNo").notEmpty().withMessage("Please provide a valid mobile number").matches(/^[0-9]{10}$/).withMessage("Mobile number must be exactly 10 digits"),
        body("termsAccepted").custom((value) => value === true || value === "true").withMessage("You must accept the Terms & Conditions")
    ]
}

const organizerLoginValidator = () => {
    return [
        body("email").notEmpty().withMessage('please provide an email').trim().isEmail().withMessage('Please provide a valid email'),
        body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters')
    ]
};

const organizerProfileUpdateValidator = () => {
  return [
    body("organizerName").optional().isLength({ min: 4 }).withMessage("Organizer name must be at least 4 characters long"),
    body("email").optional().trim().isEmail().withMessage("Please provide a valid email address"),
  ];
};

export {
  organizerRegisterValidator,
  organizerLoginValidator,
  organizerProfileUpdateValidator,
};