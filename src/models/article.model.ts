import mongoose from "mongoose";

interface IArticle {
    title: string;
    content: string;
    category: mongoose.Types.ObjectId;
    author: mongoose.Types.ObjectId;
    image: {
        url: string;
        public_id: string;
    };
}

const articleSchema = new mongoose.Schema<IArticle>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    image: {
        url: {
            type: String,
            required: true
        },
        public_id: {
            type: String,
            required: true
        }
    }
},
    { timestamps: true }
)

const Articles = mongoose.model<IArticle>('Articles', articleSchema);

export default Articles;