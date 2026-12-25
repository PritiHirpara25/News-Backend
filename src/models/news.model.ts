import mongoose from "mongoose";

interface INews {
    title: string;
    content: string;
    category: mongoose.Types.ObjectId;
    author: mongoose.Types.ObjectId;
    image: string;
}

const newsSchema = new mongoose.Schema<INews>({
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
        type: String,
        required: true
    }
},
    { timestamps: true }
)

const News = mongoose.model<INews>('News', newsSchema);

export default News;