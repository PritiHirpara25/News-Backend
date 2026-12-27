import mongoose from "mongoose";

interface IUser {
    fullname: string;
    username: string;
    password: string;
    role: 'author' | 'admin';
}

const userSchema = new mongoose.Schema<IUser>({
    fullname: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['author', 'admin'],
        default: 'author',
        required: true
    }
})

userSchema.set('toJSON', {
    transform: (_doc, ret) => {
        const { password, ...safeUser } = ret;
        return safeUser;
    },
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;