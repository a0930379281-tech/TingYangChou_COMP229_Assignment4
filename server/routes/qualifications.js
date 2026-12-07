const router=require('express').Router(),c=require('../controllers/qualifications'),auth=require('../middleware/auth'),admin=require('../middleware/admin');
router.get('/',c.all);router.get('/:id',c.one);router.post('/',auth,admin,c.create);router.put('/:id',auth,admin,c.update);router.delete('/:id',auth,admin,c.remove);module.exports=router;
