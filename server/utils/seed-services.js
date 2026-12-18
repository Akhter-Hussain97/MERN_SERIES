// Run once from the server folder:  node utils/seed-services.js
// Adds sample services only if the "services" collection is empty.
require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("../models/service_model");

const sampleServices = [
    { service: "Web Development", description: "Responsive websites and web apps built with the MERN stack.", price: "50,000", provider: "Shirani Tech" },
    { service: "Mobile App Development", description: "Cross-platform mobile apps for Android and iOS.", price: "80,000", provider: "Shirani Tech" },
    { service: "UI/UX Design", description: "Clean, user-friendly interface and experience design.", price: "30,000", provider: "Shirani Tech" },
    { service: "Digital Marketing", description: "SEO, social media and ad campaigns to grow your business.", price: "25,000", provider: "Shirani Tech" },
    { service: "Cloud Hosting", description: "Secure deployment, hosting and maintenance for your apps.", price: "15,000", provider: "Shirani Tech" },
    { service: "Technical Support", description: "Ongoing bug fixing, updates and technical help.", price: "10,000", provider: "Shirani Tech" }
];

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const count = await Service.countDocuments();
        if (count > 0) {
            console.log(`Skipped: ${count} services already exist`);
        } else {
            await Service.insertMany(sampleServices);
            console.log(`Added ${sampleServices.length} services`);
        }
    } catch (err) {
        console.error("Seed failed:", err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seed();
