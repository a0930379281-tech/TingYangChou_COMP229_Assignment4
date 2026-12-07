
const Model = require("../models/Contact");

// Fields allowed to be saved in MongoDB
const fields = [
    "firstname",
    "lastname",
    "phone",
    "email",
    "message"
];

// Keep only allowed fields
const clean = (data = {}) => {
    return Object.fromEntries(
        fields
            .filter((key) =>
                Object.prototype.hasOwnProperty.call(data, key)
            )
            .map((key) => [key, data[key]])
    );
};

// Return document without sensitive information
const publicDoc = (doc) => {
    if (!doc) return doc;

    const obj = doc.toObject();
    delete obj.password;

    return obj;
};

// GET - Retrieve all contacts
exports.all = async (req, res, next) => {
    try {
        const docs = await Model.find();
        res.json(docs);
    } catch (error) {
        next(error);
    }
};

// GET - Retrieve a contact by ID
exports.one = async (req, res, next) => {
    try {
        const doc = await Model.findById(req.params.id);

        if (!doc) {
            return res.status(404).json({
                message: "Not found"
            });
        }

        res.json(publicDoc(doc));
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid ID"
            });
        }

        next(error);
    }
};

// POST - Create a new contact
exports.create = async (req, res, next) => {
    try {
        const data = clean(req.body);

        const doc = await Model.create(data);

        res.status(201).json(publicDoc(doc));
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Duplicate value"
            });
        }

        next(error);
    }
};

// PUT/PATCH - Update a contact
exports.update = async (req, res, next) => {
    try {
        const data = clean(req.body);

        const doc = await Model.findByIdAndUpdate(
            req.params.id,
            data,
            {
                new: true,
                runValidators: true
            }
        );

        if (!doc) {
            return res.status(404).json({
                message: "Not found"
            });
        }

        res.json(publicDoc(doc));
    } catch (error) {
        if (
            error.name === "CastError" ||
            error.name === "ValidationError"
        ) {
            return res.status(400).json({
                message: error.message
            });
        }

        next(error);
    }
};

// DELETE - Remove one contact
exports.remove = async (req, res, next) => {
    try {
        const doc = await Model.findByIdAndDelete(
            req.params.id
        );

        if (!doc) {
            return res.status(404).json({
                message: "Not found"
            });
        }

        res.json({
            message: "Deleted"
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid ID"
            });
        }

        next(error);
    }
};

// DELETE - Remove all contacts
exports.removeAll = async (req, res, next) => {
    try {
        const result = await Model.deleteMany({});

        res.json({
            deletedCount: result.deletedCount
        });
    } catch (error) {
        next(error);
    }
};
