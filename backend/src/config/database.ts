import { MongooseError } from "mongoose";

const mongoose = require('mongoose');

const DB_CONNECTION = process.env.DATABASE_URL

const db = mongoose.connect(DB_CONNECTION, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).
then(() => {
console.log('Connected to MongoDB');
}).
catch((error: MongooseError) => {
console.error('Error connecting to MongoDB:', error);
});


db.on('error', (error: MongooseError) => {
console.error('MongoDB connection error:', error);
});

db.once('open', () => {
console.log('Connected to MongoDB');
});

db.on('disconnected', () => {
console.log('Disconnected from MongoDB');
});

export default db