const Service = require("../models/service_model");

const services = async (req, res) => {
    try {
        const response = await Service.find();
        if (!response || response.length === 0) {
            return res.status(404).json({ message: "No service found" });
        }
        return res.status(200).json({ services: response });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Services not available" });
    }
};

module.exports = services;
