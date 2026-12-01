const mongoose = require ("mongoose");
const employeeSchema = new mongoose.Schema({
    _id:{
        type:Number,
        required:true,
        min:0,
        max:1000
    }, 
    id:{
        type:Number
    },
    name:{
        type:String,
        required: true,
        minlength:3,
    },
    designation:{
        type:String,
        default:"worker"
    },
    salary:{
        type:Number
    }

},
{
    timestamps:true
}
);

const employee = mongoose.model("employee", employeeSchema, "emp");
module.exports = employee;