const express = require('express');
const router = express.Router();
const cuentasController = require('../controllers/cuentasController');

router.get('/', cuentasController.getAllCuentas);
router.get('/balance', cuentasController.getActiveBalance); // ✅ antes de :id
router.get('/query', cuentasController.searchCuentas);
router.get('/:id', cuentasController.getCuentaById);

module.exports = router;