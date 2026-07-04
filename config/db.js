const mongoose = require('mongoose');

const connectdb = async()=>{
    try{
         await mongoose.connect('mongodb+srv://noshmauppuluri_db_user:fxjJlv6rxw7PXDTD@cluster0.nzyu62s.mongodb.net/?appName=Cluster0')
         console.log("connected db")
    }catch(err){

    }
}

module.exports = connectdb