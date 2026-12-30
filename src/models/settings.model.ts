import mongoose from "mongoose";

interface ISettings {
    website_title: string;
    website_logo: {
        url: string;
        public_id: string;
    };
    footer_description: string
}

const settingsSchema = new mongoose.Schema<ISettings>({
    website_title: {
        type: String,
        required: true,
        trim: true
    },
    website_logo: {
        type: {
            url: {
                type: String,
                default: ""
            },
            public_id: {
                type: String,
                default: ""
            }
        },
        default: {
            url: "",
            public_id: ""
        },
        validate: {
            validator: function (value: { url: string; public_id: string }) {
                return (!value.url && !value.public_id) ||
                    (Boolean(value.url) && Boolean(value.public_id));
            },
            message: "Logo URL and public ID must both be provided."
        }
    },
    footer_description: {
        type: String,
        required: true,
        trim: true,
    }
}, { timestamps: true });

const Settings = mongoose.model("settings", settingsSchema);

export default Settings;