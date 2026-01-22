const  ExternalData  = require('../models/ExternalData')
require('dotenv').config()
const axios = require('axios');

const externalData = async (req, res) => {
    try {
        const getExternalItems = await axios.get(process.env.BASE_URL)

        //map the data into the required format
        const placeholderData = [getExternalItems.data].map((item) => ({
            userId: item.userId,
            title: item.title,
            completed: item.completed
        }))

        await ExternalData.bulkWrite(
            placeholderData.map((items) => ({
                updateOne: {
                    filter: {userId: items.userId},
                    update: {$set: items},
                    upsert: true
                },
            }))
        )

        res.status(200).json({
            success: true,
            message: "Data downloaded and saved successfully into the db."
        })

        
    } catch (error) {
        if (error.response) {
            console.error(error.response.data);
        } else if (error.request) {
            console.error("No response from server");
        } else {
            console.error(error.message);
        }
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })

    }
}

module.exports = externalData