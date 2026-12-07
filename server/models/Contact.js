
const mongoose = require("mongoose");

// Contact information schema
const contactSchema = new mongoose.Schema(
    {
        firstname: {
            type: String,
            required: true,
            trim: true
        },

        lastname: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            trim: true,
            default: ""
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        message: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Contact", contactSchema);
