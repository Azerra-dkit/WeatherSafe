require('dotenv').config({ path: __dirname + '/.env' });
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

async function sendTestAlert() {
    console.log('📤 Sending SMS alert...');
    const startTime = Date.now();

    try {
        // 1. Request Accepted check
        const message = await client.messages.create({
            body: 'sms_appointment_reminders',
            from: process.env.TWILIO_FROM,
            to: process.env.TEST_CONTACT,
        });

        console.log('✅ Request accepted by Twilio');
        console.log('   SID:', message.sid);
        console.log('   Initial status:', message.status);

        // 2. Poll after 10 seconds to check Delivered vs Sent vs Failed
        setTimeout(async () => {
            try {
                const updated = await client.messages(message.sid).fetch();
                const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

                console.log(`\n📬 Status check after ${elapsed}s:`);
                console.log('   Status:', updated.status);
                if (updated.errorCode) {
                    console.log('   Error code:', updated.errorCode, updated.errorMessage);
                }
                console.log('   Note: "delivered" = carrier confirmed; "acknowledged" requires recipient reply.');
            } catch (pollErr) {
                console.error('❌ Failed to fetch status:', pollErr.message);
            }
        }, 10000);
    } catch (err) {
        console.error('❌ Request failed:', err.message);
    }
}

sendTestAlert();