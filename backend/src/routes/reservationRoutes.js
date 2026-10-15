import express from 'express';
import { submitReservation, getReservations } from '../controllers/reservationController.js';

const router = express.Router();

router.route('/')
  .post(submitReservation)
  .get(getReservations);

export default router;
