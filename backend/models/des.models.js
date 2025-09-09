import mongoose from "mongoose";

const desSchema = new mongoose.Schema({
   des :{type :String, required :true},
   des2 :{type :String, required :true}

},
{timestamps:true}
)

export default mongoose.model("des",desSchema)