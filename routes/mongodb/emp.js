const express = require("express");
const router = express.Router();
const employee = require("../../db/empModel.js");

router.get("/", async (req, res) => {
    try {
        const allEmpData = await employee.find();
        if (allEmpData.length === 0) {
            return res.status(404).json({ message: "record not found" });
        }
        res.status(200).json(allEmpData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch employee records" });
    }
});

router.get("/:id", async (req,res)=>{
    try{
        const empData = await employee.findOne({id:req.params.id});
        if(!empData){
            return res.status(404).json({message:"employyee not found"})
        }
        res.status(200).json(empData)
    }catch(error){
        return res.status(400).json({message:error.message})
    }
})
router.post("/", async(req,res)=>{
    try{
        const newEmp = await employee.create(req.body)
        if(!newEmp){
            return res.status(404).json({message:"Record not inserted"})
        }
        res.status(200).json(req.body)
    }catch(error){
        return res.status(400).json({message: error.message})
    }
})
router.put("/update/:id", async (req, res) => {
    try {
        const updateEmp = await employee.findOneAndUpdate(
            { id: req.params.id }, // Changed from _id to id to match /emp/100
            req.body,
            { 
                new: true,
                runValidators: true
            }
        );

        if (!updateEmp) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.status(200).json(updateEmp);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/delete/:id", async(req,res)=>{
    try{
        const deleteEmp = await employee.findOneAndDelete({id:req.params.id});
      if (!deleteEmp) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json({ 
            message: "Employee deleted successfully", 
            deletedEmployee: deleteEmp 
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
module.exports = router;