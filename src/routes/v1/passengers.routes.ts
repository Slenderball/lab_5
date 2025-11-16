import { Router } from 'express';
import { UserController } from '../../controllers/user.controller';
import { validatorCreateUser } from '../../middleware/validation/passenger/validatorCreateUser';
import { validatorUpdateUser } from '../../middleware/validation/passenger/validatorUpdateUser';

const router = Router();
const userController = new UserController();

router.post('/', validatorCreateUser, userController.create);
router.get('/', userController.find);
router.get('/:id', userController.findOne);
router.patch('/:id', validatorUpdateUser, userController.update);
router.delete('/:id', userController.delete);

export default router;