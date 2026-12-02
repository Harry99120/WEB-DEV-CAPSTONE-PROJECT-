import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},description:{type:String,default:''},status:{type:String,enum:['planning','active','completed','archived'],default:'planning'},priority:{type:String,enum:['low','medium','high'],default:'medium'},owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},members:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],dueDate:{type:Date},color:{type:String,default:'#7c3aed'}},{timestamps:true});
export default mongoose.model('Project',schema);
