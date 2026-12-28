import mongoose from "mongoose";
import slugify from 'slugify';

interface ICategory {
    name: string;
    description: string;
    slug: string;
}

const categorySchema = new mongoose.Schema<ICategory>({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    }
},
    { timestamps: true }
)

categorySchema.pre('validate', function () {
    if (this.isModified("name")) {
        this.slug = slugify(this.name, {
            lower: true,
            strict: true
        });
    }
})

const Category = mongoose.model<ICategory>('Category', categorySchema);

export default Category;