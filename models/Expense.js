const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true,
    },
    
    product:{
        type : String,
        required:true

    },

    select:{
        type:String,
        required:true
    },
    quantity:{
        type:Number,
        required:true
    },

    price:{
        type:Number,
        required:true
    },

    total:{
        type:Number,
        required:true
    },

    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model("Expense", expenseSchema);
