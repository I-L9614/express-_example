import express from 'express';

const router = express.Router();

router.get('/', (req,res) => {
    res.send(['user1','user2'])
})


router.get('/:id',async (req, res) => {
    res.send({
        id: req.params.id
    })
})


export default router;