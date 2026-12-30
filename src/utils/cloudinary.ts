import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js"
import type { UploadApiResponse } from "cloudinary";

export const uploadImage = (
    buffer: Buffer,
    folder = "news-cms/articles"
): Promise<UploadApiResponse> => {
    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                if (!result) {
                    return reject(new Error("Image upload failed"));
                }

                resolve(result);
            }
        );

        Readable.from(buffer).pipe(uploadStream);

    })
}