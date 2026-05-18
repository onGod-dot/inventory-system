const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.post('/', controller.createProduct);
router.get('/', controller.getAllProducts);
router.patch('/:id', controller.updateProduct);
router.delete('/:id', controller.deleteProduct);
router.get('/search', controller.searchProducts);
router.get('/total-stock', controller.getTotalStock);
router.get('/average-price-per-category', controller.getAveragePricePerCategory);
router.get('/most-expensive', controller.getMostExpensiveProduct);
router.get('/paginate', controller.getPaginatedProducts);
router.post('/bulk-insert', controller.bulkInsertProducts);



module.exports = router;
