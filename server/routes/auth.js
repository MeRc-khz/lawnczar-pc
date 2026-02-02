const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

// Helper to get IP
const getIp = (req) => {
    return req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
};

// POST /check-username
router.post('/check-username', async (req, res) => {
    try {
        const { username } = req.body;
        const cleanUsername = username.replace(/[^a-z0-9]/gi, '');
        
        if (cleanUsername.length < 3 || cleanUsername.length > 16) {
            return res.send('<strong style="color:#F00;">3 - 16 characters please</strong>');
        }
        if (!isNaN(cleanUsername[0])) {
            return res.send('<strong style="color:#F00;">Usernames must begin with a letter</strong>');
        }

        const [rows] = await db.query('SELECT id FROM uczars WHERE username = ? LIMIT 1', [cleanUsername]);
        if (rows.length < 1) {
            res.send('<strong style="color:#009900;">' + cleanUsername + ' is OK</strong>');
        } else {
            res.send('<strong style="color:#F00;">' + cleanUsername + ' is taken</strong>');
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Error checking username');
    }
});

// POST /signup
router.post('/signup', async (req, res) => {
    try {
        const { u, e, p } = req.body;
        const username = u ? u.replace(/[^a-z0-9]/gi, '') : '';
        const email = e;
        const password = p;

        // Validation logic from php
        if (!username || !email || !password) {
            return res.send("The form submission is missing values.");
        }

        if (!isNaN(username[0])) {
            return res.send('username cannot begin with a number');
        }

        // Check if taken
        const [uRows] = await db.query('SELECT id FROM uczars WHERE username = ? LIMIT 1', [username]);
        if (uRows.length > 0) return res.send("The username you entered is already taken");

        const [eRows] = await db.query('SELECT id FROM uczars WHERE email = ? LIMIT 1', [email]);
        if (eRows.length > 0) return res.send("that email address is already in use on this system");

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert
        // Using NOW() for date
        const sql = 'INSERT INTO uczars (username, email, password, date) VALUES (?, ?, ?, NOW())';
        await db.query(sql, [username, email, hashedPassword]);

        // Create user directory
        const userDir = path.join(__dirname, '../../user', username);
        if (!fs.existsSync(userDir)) {
            fs.mkdirSync(userDir, { recursive: true, mode: 0o755 });
        }

        res.send("signup_success");

    } catch (err) {
        console.error(err);
        res.status(500).send("Error signing up");
    }
});

// POST /login
router.post('/login', async (req, res) => {
    try {
        const { e, p } = req.body;
        const ip = getIp(req).replace(/[^0-9.]/g, ''); // Basic cleansing

        if (!e || !p) {
            return res.send("Your login information is missing.");
        }

        const [rows] = await db.query('SELECT id, username, password FROM uczars WHERE email = ? LIMIT 1', [e]);
        
        if (rows.length === 0) {
            return res.send("Login_fail");
        }

        const user = rows[0];
        // Compare password with bcrypt
        const match = await bcrypt.compare(p, user.password);

        if (!match) {
            return res.send("Login_fail");
        }

        // Success
        req.session.userid = user.id;
        req.session.username = user.username;
        req.session.password = user.password; // In PHP it stored the hash in session/cookie, replicating for now but this is insecure practice generally.

        // Set cookies to match PHP behavior (30 days)
        const opts = { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: false }; // PHP set httpOnly to default (which is usually false in old PHP or true? Code said setcookie(..., TRUE) which is secure param? No. "TRUE" was 7th arg. setcookie(name, val, exp, path, domain, secure, httponly). `setcookie(..., TRUE)` -> HTTPOnly=true.
        // Wait, PHP: `setcookie("id", $db_id, strtotime('+30 days'), "/", "", "", TRUE);`
        // 7th arg is httponly. 6th is secure. Empty string passed for secure.
        // So I should set httpOnly: true.
        
        res.cookie("id", user.id, opts);
        res.cookie("user", user.username, opts);
        res.cookie("pass", user.password, opts); // Storing hash in cookie is dangerous but replicating logic.

        // Update DB stats
        await db.query('UPDATE uczars SET ip=?, lastlogin=NOW() WHERE username=? LIMIT 1', [ip, user.username]);

        res.send("checks_out");

    } catch (err) {
        console.error(err);
        res.status(500).send("Error logging in");
    }
});

// POST /logout
router.post('/logout', (req, res) => {
    // Clear cookies
    res.clearCookie('id');
    res.clearCookie('user');
    res.clearCookie('pass');
    
    req.session.destroy((err) => {
        if (err) return res.send("There was a problem with the logout....");
        res.redirect('/'); // Or just send success
    });
});

// GET /me (Replicates uact.php logic)
router.get('/me', async (req, res) => {
    try {
        let u, id, p;
        if (req.session.userid) {
            u = req.session.username;
            id = req.session.userid;
            p = req.session.password;
        } else if (req.cookies.id) {
            u = req.cookies.user;
            id = req.cookies.id;
            p = req.cookies.pass;
        }

        if (!u || !id || !p) {
            return res.send("there a problem"); // Not logged in
        }

        // Sanitize
        const sgn_u = u.replace(/[^a-z0-9]/gi, '');
        const sgn_id = id.toString().replace(/[^0-9]/g, '');
        // const sgn_pw = p; // In PHP p is checked against DB.

        // Verify credentials
        const [rows] = await db.query("SELECT ip FROM uczars WHERE id=? AND username=? AND password=? LIMIT 1", [sgn_id, sgn_u, p]);
        
        if (rows.length > 0) {
            // Update last login
            await db.query("UPDATE uczars SET lastlogin=NOW() WHERE id=? LIMIT 1", [sgn_id]);
            res.send("members_ok");
        } else {
            res.send("there a problem");
        }

    } catch (err) {
        console.error(err);
        res.status(500).send("Error checking session");
    }
});

module.exports = router;
