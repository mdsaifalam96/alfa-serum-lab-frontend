# Complete MERN Backend for Alfa Serum Lab

Deploy this on **Railway**, **Render**, or any VPS.

---

## 📁 Project Structure

```
alfa-backend/
├── package.json
├── .env
├── server.js
├── config/
│   └── db.js
├── models/
│   └── Booking.js
├── routes/
│   └── bookings.js
├── services/
│   └── notification.js
└── middleware/
    └── errorHandler.js
```

---

## 1. package.json

```json
{
  "name": "alfa-serum-backend",
  "version": "1.0.0",
  "description": "Backend API for Alfa Serum Lab Home Collection",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "mongoose": "^8.0.3",
    "twilio": "^4.19.3",
    "express-validator": "^7.0.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

---

## 2. .env (Environment Variables)

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/alfaserumlab

# Twilio Credentials (get from twilio.com/console)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# Lab Owner Details
LAB_OWNER_PHONE=+91 96250 09095
LAB_OWNER_WHATSAPP=whatsapp:+91 96250 09095

# Frontend URL (for CORS)
FRONTEND_URL=alfaserumlab.com
```

---

## 3. server.js (Main Entry Point)

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookingRoutes = require('./routes/bookings');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/bookings', bookingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Alfa Serum Lab API is running' });
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

---

## 4. config/db.js (MongoDB Connection)

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

---

## 5. models/Booking.js (MongoDB Schema)

```javascript
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  date: {
    type: Date,
    required: [true, 'Collection date is required']
  },
  timeSlot: {
    type: String,
    required: [true, 'Time slot is required'],
    enum: ['7:00 AM - 9:00 AM', '9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM', '4:00 PM - 6:00 PM']
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true,
    maxlength: 500
  },
  landmark: {
    type: String,
    trim: true,
    maxlength: 200
  },
  pincode: {
    type: String,
    trim: true
  },
  tests: {
    type: String,
    trim: true,
    maxlength: 500
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  notificationSent: {
    user: { type: Boolean, default: false },
    lab: { type: Boolean, default: false }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Format phone number before saving
bookingSchema.pre('save', function(next) {
  // Clean and format phone number
  this.phone = this.phone.replace(/[\s\-\(\)]/g, '');
  if (!this.phone.startsWith('+91') && !this.phone.startsWith('91')) {
    this.phone = '+91' + this.phone;
  } else if (this.phone.startsWith('91') && !this.phone.startsWith('+91')) {
    this.phone = '+' + this.phone;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
```

---

## 6. services/notification.js (Twilio SMS & WhatsApp)

```javascript
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Send SMS to user
const sendUserSMS = async (booking) => {
  try {
    const message = await client.messages.create({
      body: `🙏 Thank You ${booking.name}!

Your home sample collection is booked with Alfa Serum Lab.

📅 Date: ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
🕐 Time: ${booking.timeSlot}
📍 Address: ${booking.address}

Our phlebotomist will arrive at your doorstep.

For queries: +91 8459124275
- Alfa Serum Lab`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: booking.phone
    });
    console.log(`✅ User SMS sent: ${message.sid}`);
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error(`❌ User SMS failed: ${error.message}`);
    return { success: false, error: error.message };
  }
};

// Send WhatsApp to user
const sendUserWhatsApp = async (booking) => {
  try {
    const message = await client.messages.create({
      body: `🙏 *Thank You for Choosing Alfa Serum Lab!*

Dear ${booking.name},

We have received your home sample collection request.

━━━━━━━━━━━━━━━━━━━━
📋 *YOUR BOOKING DETAILS*
━━━━━━━━━━━━━━━━━━━━

👤 *Name:* ${booking.name}
📞 *Phone:* ${booking.phone}
📅 *Date:* ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
🕐 *Time Slot:* ${booking.timeSlot}
📍 *Address:* ${booking.address}
${booking.landmark ? `🏠 *Landmark:* ${booking.landmark}` : ''}
${booking.tests ? `🧪 *Tests:* ${booking.tests}` : ''}

━━━━━━━━━━━━━━━━━━━━
✅ Our phlebotomist will arrive at your doorstep on the scheduled date and time.

📞 For any queries, call us: +91 8459124275

*Alfa Serum Lab - Your Health, Our Priority* 🏥`,
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${booking.phone}`
    });
    console.log(`✅ User WhatsApp sent: ${message.sid}`);
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error(`❌ User WhatsApp failed: ${error.message}`);
    return { success: false, error: error.message };
  }
};

// Send notification to lab owner
const sendLabNotification = async (booking) => {
  try {
    const message = await client.messages.create({
      body: `🔔 *NEW HOME COLLECTION BOOKING*

━━━━━━━━━━━━━━━━━━━━
📋 *PATIENT DETAILS*
━━━━━━━━━━━━━━━━━━━━

👤 *Name:* ${booking.name}
📞 *Phone:* ${booking.phone}
📅 *Date:* ${new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
🕐 *Time Slot:* ${booking.timeSlot}
📍 *Address:* ${booking.address}
${booking.landmark ? `🏠 *Landmark:* ${booking.landmark}` : ''}
${booking.pincode ? `📮 *Pincode:* ${booking.pincode}` : ''}
${booking.tests ? `🧪 *Tests Required:* ${booking.tests}` : ''}

━━━━━━━━━━━━━━━━━━━━
⏰ Please confirm and schedule phlebotomist visit.`,
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: process.env.LAB_OWNER_WHATSAPP
    });
    console.log(`✅ Lab notification sent: ${message.sid}`);
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error(`❌ Lab notification failed: ${error.message}`);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendUserSMS,
  sendUserWhatsApp,
  sendLabNotification
};
```

---

## 7. routes/bookings.js (API Routes)

```javascript
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const { sendUserSMS, sendUserWhatsApp, sendLabNotification } = require('../services/notification');

// Validation rules
const bookingValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('date').notEmpty().withMessage('Date is required').isISO8601(),
  body('timeSlot').notEmpty().withMessage('Time slot is required'),
  body('address').trim().notEmpty().withMessage('Address is required').isLength({ max: 500 })
];

// @route   POST /api/bookings
// @desc    Create new booking and send notifications
// @access  Public
router.post('/', bookingValidation, async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { name, phone, email, date, timeSlot, address, landmark, pincode, tests } = req.body;

    // Create booking
    const booking = new Booking({
      name,
      phone,
      email,
      date,
      timeSlot,
      address,
      landmark,
      pincode,
      tests
    });

    await booking.save();

    // Send notifications (async, don't block response)
    const notifications = {
      userSMS: null,
      userWhatsApp: null,
      labNotification: null
    };

    // Send all notifications in parallel
    const [userSMSResult, userWhatsAppResult, labResult] = await Promise.all([
      sendUserSMS(booking),
      sendUserWhatsApp(booking),
      sendLabNotification(booking)
    ]);

    notifications.userSMS = userSMSResult;
    notifications.userWhatsApp = userWhatsAppResult;
    notifications.labNotification = labResult;

    // Update booking with notification status
    booking.notificationSent = {
      user: userSMSResult.success || userWhatsAppResult.success,
      lab: labResult.success
    };
    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        booking,
        notifications
      }
    });

  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: error.message
    });
  }
});

// @route   GET /api/bookings
// @desc    Get all bookings (for admin)
// @access  Private (add auth middleware in production)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message
    });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch booking',
      error: error.message
    });
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update booking',
      error: error.message
    });
  }
});

module.exports = router;
```

---

## 8. middleware/errorHandler.js

```javascript
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
```

---

## 🚀 Deployment Instructions

### Option 1: Railway (Recommended)

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub"
3. Create a new repo with the above files
4. Add environment variables in Railway dashboard
5. Deploy automatically

### Option 2: Render

1. Go to [render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repo
4. Set environment variables
5. Deploy

### Option 3: VPS (DigitalOcean/AWS)

```bash
# Clone your repo
git clone https://github.com/your-username/alfa-backend.git
cd alfa-backend

# Install dependencies
npm install

# Create .env file with your credentials
nano .env

# Start with PM2 (production)
npm install -g pm2
pm2 start server.js --name "alfa-api"
pm2 save
```

---

## 📱 Twilio Setup

1. Sign up at [twilio.com](https://www.twilio.com/try-twilio)
2. Get your Account SID and Auth Token from Console
3. Buy a phone number for SMS
4. For WhatsApp: Join sandbox at [twilio.com/console/sms/whatsapp/sandbox](https://www.twilio.com/console/sms/whatsapp/sandbox)
5. For production WhatsApp: Apply for WhatsApp Business API

---

## 🔗 Connect Frontend to Backend

Update your `HomeCollection.tsx` to call the API:

```typescript
const handleSubmit = async () => {
  try {
    const response = await fetch('https://your-backend-url.com/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        date: date?.toISOString(),
        timeSlot: formData.timeSlot,
        address: formData.address,
        landmark: formData.landmark,
        pincode: formData.pincode,
        tests: formData.tests,
      }),
    });

    const data = await response.json();
    
    if (data.success) {
      toast({
        title: "Booking Confirmed! ✅",
        description: "You will receive a confirmation message shortly.",
      });
      // Reset form
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    toast({
      title: "Booking Failed",
      description: error.message,
      variant: "destructive",
    });
  }
};
```

---

## 📞 Support

For any issues with deployment, contact your developer or refer to the respective platform's documentation.
