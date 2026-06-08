import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password', salt);

        const users = [
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'admin'
            },
            {
                name: 'Dr. Smith',
                email: 'smith@example.com',
                password: hashedPassword,
                role: 'doctor'
            },
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: hashedPassword,
                role: 'patient'
            }
        ];

        // Insert manually because Model.create or insertMany hooks might re-hash if not careful
        // Actually, we pre-hash and use insertMany which bypasses 'save' middleware usually, so it's safe if we hash it manually.
        await User.insertMany(users);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
}

if (process.argv[2] === '-d') {
    // destroyData();
} else {
    importData();
}
