import { Router } from 'express';
import authRouter from './auth';
import usersRouter from './users';
import ticketRouter from './ticket.routes';
import passengerRouter from './passengers.routes';

const router = Router();

router.use('/auth', authRouter);
router.use('/users', usersRouter); 
router.use('/', ticketRouter);  
router.use('/passengers', passengerRouter); 

export default router;