import { type Request, type Response } from "express";
import Settings from "../../models/settings.model.js";
import { uploadImage } from "../../utils/cloudinary.js";
import cloudinary from "../../config/cloudinary.js";

export const getSettings = async (req: Request, res: Response) => {
    try {

        const settings = await Settings.findOne();

        return res.status(200).json({
            message: "Settings fetched successfully",
            settings
        })

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch settings"
        });
    }
}

export const updateSettings = async (req: Request, res: Response) => {
    try {

        const { website_title, footer_description } = req.body;
        const file = req.file;


        if (!website_title?.trim() || !footer_description?.trim()) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const existingSettings = await Settings.findOne();

        if (!existingSettings && !file) {
            return res.status(400).json({
                message: "Website logo is required"
            });
        }

        let website_logo = existingSettings?.website_logo;

        if (file) {
            const result = await uploadImage(file.buffer, "news-cms/settings");

            website_logo = {
                url: result.secure_url,
                public_id: result.public_id
            };
        }

        const settings = await Settings.findOneAndUpdate(
            {},
            {
                website_title: website_title.trim(),
                website_logo,
                footer_description: footer_description.trim()
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        if (
            file &&
            existingSettings?.website_logo?.public_id &&
            existingSettings.website_logo.public_id !== website_logo?.public_id
        ) {
            await cloudinary.uploader.destroy(existingSettings.website_logo.public_id);
        }

        return res.status(200).json({
            message: "Settings updated successfully",
            settings
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update settings"
        });
    }
}