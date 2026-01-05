const {Schema, model} = require('mongoose');

const TaskSchema = new Schema({
    title: {
    type: String,
    required: true,
    maxlength: 50
  },
  status:{
    type:Boolean,
  },
  priority:{
    type:String
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },

})

const TaskModel = model('Task', TaskSchema);

module.exports = TaskModel