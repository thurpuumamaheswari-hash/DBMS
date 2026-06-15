const express = require("express");

const router = express.Router();

const ActivityLog =
require("./ActivityLog");


// CREATE LOG

router.post("/", async (req, res) => {

    try {

        const log =
        new ActivityLog(req.body);

        await log.save();

        res.status(201).json(log);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL LOGS

router.get("/", async (req, res) => {

    try {

        const logs =
        await ActivityLog.find()
        .sort({ timestamp: -1 });

        res.json(logs);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET LOG BY ID

router.get("/:id", async (req, res) => {

    try {

        const log =
        await ActivityLog.findById(
            req.params.id
        );

        if (!log) {

            return res.status(404).json({
                message: "Log Not Found"
            });
        }

        res.json(log);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE LOG

router.delete("/:id", async (req, res) => {

    try {

        await ActivityLog.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:
            "Log Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;