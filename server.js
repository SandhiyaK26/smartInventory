mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(async () => {
    console.log('MongoDB connected!');

    // Create default admin if it doesn't exist
    const User = require('./models/User');
    const bcrypt = require('bcrypt');

    const admin = await User.findOne({ email: 'admin@example.com' });
    if(!admin){
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await new User({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin'
        }).save();
        console.log('Default admin created: admin@example.com / admin123');
    } else {
        console.log('Admin already exists');
    }
})
.catch(err => console.error('MongoDB connection error:', err));
