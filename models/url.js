const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
  {
    originalUrl : {
        type : String,
        required : true
    },
    shortCode: {
      type: String,
    //   required: true,
      unique: true,
    },
    clicks : {
        type : Number,
        default : 0
    },  
    // visitHistory: [{ timestamp: { type: Number } }],
    createdBy : {
      type : mongoose.Schema.Types.ObjectId,
      ref : 'User',
    },
    expiryDate : {
        type : Date
    },
    analytics : [
      {
        ip : String,
        userAgent : String,
        createdAt : {
          type : Date,
          default : Date.now()
        }
      }
    ]
  },
  { timestamps: true },
);

const URL = mongoose.model("url", urlSchema);

module.exports = URL;
