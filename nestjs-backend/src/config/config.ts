export default () => ({
    jwt: {
        secretAccess: process.env.JWT_SECRET_ACCESS,
        secretRefresh: process.env.JWT_SECRET_REFRESH,
    },
    database: {
        connectionString: process.env.MONGO_URI,
    },
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET,
        secure: true,
    },
});
