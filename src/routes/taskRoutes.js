
import {Router} from 'express';
import {getAll,getOne,create,update,remove} from '../controllers/taskController.js';
import {validateTask} from '../middleware/validateTask.js';
const router=Router();

router.get('/',getAll);
router.get('/:id',getOne);
router.post('/',validateTask,create);
router.put('/:id',validateTask,update);
router.delete('/:id',remove);

export default router;
