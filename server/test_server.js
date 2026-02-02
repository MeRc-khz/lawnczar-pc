// using global fetch
// Actually in Node 18+ fetch is global. If <18 need node-fetch.
// I'll assume global fetch or use http.

async function test() {
    const baseUrl = 'http://localhost:3000';
    let cookie = '';

    console.log('--- Starting Tests ---');

    // 1. Check Username
    console.log('\n1. Check Username (newuser)');
    try {
        const res = await fetch(`${baseUrl}/auth/check-username`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'newuser123' })
        });
        const text = await res.text();
        console.log('Result:', text);
    } catch (e) { console.error(e); }

    // 2. Signup
    console.log('\n2. Signup (newuser123)');
    try {
        const res = await fetch(`${baseUrl}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ u: 'newuser123', e: 'newuser@example.com', p: 'password123' })
        });
        const text = await res.text();
        console.log('Result:', text);
    } catch (e) { console.error(e); }

    // 3. Login
    console.log('\n3. Login');
    try {
        const res = await fetch(`${baseUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ e: 'newuser@example.com', p: 'password123' })
        });
        const text = await res.text();
        console.log('Result:', text);
        
        // Capture cookies
        try {
            if (res.headers.getSetCookie) { // Node 20+
               cookie = res.headers.getSetCookie().join('; ');
            } else {
               cookie = res.headers.get('set-cookie'); 
            }
            console.log('Cookies received:', cookie);
        } catch (e2) { console.log('Cookie extraction error:', e2); }
    } catch (e) { console.error(e); }

    // 4. Me (Check session)
    console.log('\n4. Check Session (/me)');
    try {
        const res = await fetch(`${baseUrl}/auth/me`, {
            headers: { 'Cookie': cookie }
        });
        const text = await res.text();
        console.log('Result:', text);
    } catch (e) { console.error(e); }

    // 5. Logout
    console.log('\n5. Logout');
    try {
        const res = await fetch(`${baseUrl}/auth/logout`, {
            method: 'POST',
            headers: { 'Cookie': cookie }
        });
        if (res.ok) console.log('Logout OK');
        else console.log('Logout Failed');
    } catch (e) { console.error(e); }
}

test();
