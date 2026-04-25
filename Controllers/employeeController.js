import Employee from "../Models/employee.schema.js";

//create and save a new employee

 export const createEmployee = async (req,res) =>{
    try {
        //const {name,email}=req.body
        const newEmployee = new Employee(req.body);
        await newEmployee.save();
        res.status(200).json({message: 'Employee added sussfully',data:newEmployee})
        
    } catch (error) {
        console.log(error)
    }
}

export const getEmployee = async (req,res) =>{
    try {
        const employee = await Employee.find();
        res.status(200).json({data: employee})
    } catch (error) {
     console.log(error)   
    }
}

export const getEmployeeByid = async (req,res)=>{
    try {
        const empId =req.params.id;
        const employee = await Employee.findById(empId);
        if(!employee){
            return res.status(404).json({message:"employee not fund"})
        }
        res.status(200).json({message:"employee found",data:employee})
        
    } catch (error) {
        console.log(error)
    }
} 

export const updateEmployeeId = async (req,res)=>{
    try {
        const {email} = req.params;
        console.log("email",email)
        const {firstName,lastName,designation}=req.body;
        const result =await Employee.updateone({email},{firstName,lastName,designation});
        console.log(result);
        if(result.matchedcount === 0){
            return res.status(404).json({message:"emp not found"})
        }
        const updateEmp =await Employee.find({email});
        res.status(200).json({data:updateEmp})
        
    } catch (error) {
        console.log(error)
    }
}