const EXPO_PUSH_TOKEN = 'ExponentPushToken[U1-L2LCP_AX4uzTksp4VrG]';

async function runPushTest() {
    console.log('📤 Sending push notification...');
    const startTime = Date.now();

    // 1. Send push request
    const sendRes = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            to: EXPO_PUSH_TOKEN,
            title: 'WeatherSafe Alert Test',
            body: 'Spike test: check if this arrives in foreground, background & killed states!',
            sound: 'default',
            priority: 'high',
            channelId: 'alerts',
        }),
    });

    const sendJson = await sendRes.json();
    console.log('\n✅ Step 1 — Request Accepted Response:');
    console.log(JSON.stringify(sendJson, null, 2));

    const ticketId = sendJson?.data?.id;
    if (!ticketId) {
        console.error('❌ No ticket ID returned. Cannot poll receipt.');
        return;
    }

    // 2. Poll delivery receipt after 15 seconds
    console.log('\n⏳ Waiting 15 seconds to check delivery receipt...');
    setTimeout(async () => {
        const receiptRes = await fetch('https://exp.host/--/api/v2/push/getReceipts', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ids: [ticketId] }),
        });

        const receiptJson = await receiptRes.json();
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

        console.log(`\n📬 Step 2 — Delivery Receipt after ${elapsed}s:`);
        console.log(JSON.stringify(receiptJson, null, 2));
        console.log('\nNote: "status: ok" = delivered to FCM/APNs; "acknowledged" = user tapped notification.');
    }, 15000);
}

runPushTest().catch((err) => console.error('❌ Error:', err));