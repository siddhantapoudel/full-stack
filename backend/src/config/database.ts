import { MongooseError } from "mongoose";

const mongoose = require('mongoose');

const db = mongoose.connect('mongodb://127.0.0.1:27017/sid-user-dev', {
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