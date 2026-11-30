import ratelimiter from '../config/upstash.js';

const rateLimiter = async (req, res, next) => {
    try{
        const {success} = await ratelimiter.limit("my-limit-key");
        if(!success) {
            return res.status(429).json({
                message:"Too many requests, please try again later!"
            })
        };
        next();
    }
    catch (error) {
        console.log(`Error is ${error}`);
        next(error);
    }
};

export default rateLimiter;