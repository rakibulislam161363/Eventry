import mongoose, {Schema} from "mongoose";

const userScrema = new Schema({
  name: {
    require: true,
    type: String,
  },
  
    email: {
      require: true,
      type: String,
    },
    password:{
      require: true,
      type: String
    },
    phone:{
      require: true,
      type: String
    },
    bio:{
      require: true,
      type: String
    }
})

const UsersModel = mongoose.models.Users || mongoose.model("Users", userScrema);

export default UsersModel;