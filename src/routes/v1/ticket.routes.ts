import { Router } from 'express';
import { TicketController } from '../../controllers/ticket.controller';
import { validatorCreateTicket } from '../../middleware/validation/ticket/validatorCreateTicket';
import { validatorUpdateTicket } from '../../middleware/validation/ticket/validatorUpdateTicket';

const router = Router();
const ticketController = new TicketController();

router.post('/tickets', validatorCreateTicket, ticketController.create);
router.get('/tickets', ticketController.find);
router.get('/tickets/:id', ticketController.findOne);
router.patch('/tickets/:id', validatorUpdateTicket, ticketController.update);
router.delete('/tickets/:id', ticketController.delete);

export default router;