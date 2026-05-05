const axios = require('axios');

const postToInstagram = async (imageUrl, caption) => {
    try {
        // Step 1: Create media
        const res1 = await axios.post(
            `https://graph.facebook.com/v19.0/${process.env.IG_USER_ID}/media`,
            {
                image_url: imageUrl,
                caption: caption,
                access_token: process.env.IG_ACCESS_TOKEN
            }
        );

        const creationId = res1.data.id;

        // Step 2: Publish
        const res2 = await axios.post(
            `https://graph.facebook.com/v19.0/${process.env.IG_USER_ID}/media_publish`,
            {
                creation_id: creationId,
                access_token: process.env.IG_ACCESS_TOKEN
            }
        );

        console.log('Posted to Instagram');
        return res2.data;

    } catch (err) {
        console.log(err.response?.data || err.message);
    }
};

module.exports = postToInstagram;