const express = require('express')
const externalData = require('../controllers/external-controller')
const router = express.Router();


router.get('/external', externalData)

module.exports = router;