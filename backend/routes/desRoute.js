import express  from 'express';
import desModels from '../models/des.models.js';

const router = express.Router()

// create router 
router.post("/",async (req,res)=>{
    try {
        
        const {des,des2}=req.body;
        const description = await desModels.create({des,des2})
        res.status(200).json(description)

    } catch (error) {
        res.status(400).json({success:false,message:error.message})
    }
})

// get data 
router.get("/", async (req,res)=>{
    const des = await desModels.find()
    res.json(des)
})

// update data 
router.put("/:id", async(req,res)=>{
    try {
        const {des,des2}= req.body;
        const updateDate = {des,des2}
        const newData = await desModels.findByIdAndUpdate(req.params.id, updateDate,{new :true})
        res.json(newData)
    } catch (error) {
        res.status(400).json({ message: err.message });
    }
})

export default router;