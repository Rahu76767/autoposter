const cron = require('node-cron');
const db = require('./db');
const postToInstagram = require('./instagram');

cron.schedule('* * * * *', () => {
    console.log('Checking posts...');

    const now = new Date();

    db.query(
        "SELECT * FROM posts WHERE status='pending'",
        async (err, results) => {
            if (err) return console.log(err);

            for (let post of results) {
                if (new Date(post.schedule_time) <= now) {

                    await postToInstagram(post.image_url, post.caption);

                    db.query(
                        "UPDATE posts SET status='posted' WHERE id=?",
                        [post.id]
                    );
                }
            }
        }
    );
});