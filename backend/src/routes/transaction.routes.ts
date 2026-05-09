import { Router } from 'express';
import multer from 'multer';
import * as transactionController from '../controllers/transaction.controller';

const router = Router();
const upload = multer();

router.post('/parse-transaction', transactionController.parseTransaction);
router.post('/scan-receipt', upload.single('receipt'), transactionController.scanReceipt);
router.post('/generate-insight', transactionController.generateInsight);

export default router;
