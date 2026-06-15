const express = require("express");

const router = express.Router();

const ContentVersion =
require("./ContentVersion");


// CREATE VERSION

router.post("/", async (req, res) => {

    try {

        const version =
        new ContentVersion(req.body);

        await version.save();

        res.status(201).json(version);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL VERSIONS

router.get("/", async (req, res) => {

    try {

        const versions =
        await ContentVersion.find()
        .sort({ editedAt: -1 });

        res.json(versions);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET VERSION BY ID

router.get("/:id", async (req, res) => {

    try {

        const version =
        await ContentVersion.findById(
            req.params.id
        );

        if (!version) {

            return res.status(404).json({
                message:
                "Version Not Found"
            });
        }

        res.json(version);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE VERSION

router.delete("/:id", async (req, res) => {

    try {

        await ContentVersion.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:
            "Version Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;