const { body, validationResult } = require('express-validator');

const validateTask = [
  body('task')
    .trim()
    .escape()
    .notEmpty().withMessage('Task cannot be empty'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

module.exports = validateTask;