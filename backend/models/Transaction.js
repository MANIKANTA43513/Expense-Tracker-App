
const mongoose = require('mongoose');
module.exports = mongoose.model('Transaction', new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
  title:{type:String,required:true},
  amount:{type:Number,required:true},
  category:{type:String,required:true},
  date:{type:Date,default:Date.now},
  notes:String
},{timestamps:true}));
