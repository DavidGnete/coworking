import mongoose, {Document, Model} from "mongoose";

export interface IUser extends Document {  /* parte necesaria para typescript */
    name: string;
    email: string;
    password: string;
    createdAt:Date;
    role: "admin" | "user";
}

const UserSchema = new mongoose.Schema<IUser>({  /* aqui se define el esquema de la base de datos */
    name:{ type: String, required: true, trim: true },
    email:{ type: String, required: true, unique: true, trim: true },
    password:{ type: String, required: true, trim: true },
    role: { type: String, enum: ["admin","user"], default: "user" },
    createdAt: { type: Date, default: Date.now },
});

export const newuser: Model<IUser> = mongoose.models.newuser || mongoose.model<IUser>("newuser", UserSchema);