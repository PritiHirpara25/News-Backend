import mongoose from "mongoose";

interface IComment {
    article: mongoose.Types.ObjectId;
    name: string;
    email: string;
    content: string;
    status: 'pending' | 'approved' | 'rejected'
}

const commentSchema = new mongoose.Schema<IComment>({
    article: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'News',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    }
},
    { timestamps: true }
)

const Comment = mongoose.model<IComment>('Comment', commentSchema);

export default Comment;