const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const crypto = require("crypto");
const path = require("path");

dotenv.config();

if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is missing in .env");
}

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Learning project: inline scripts are used in index.html.
// CSP is disabled here; configure a strict CSP before production.
app.use(helmet({
    contentSecurityPolicy: false
}));

app.use(session({
    name: "it-system.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "strict",
        secure: false, // Local HTTP development only
        maxAge: 30 * 60 * 1000
    }
}));

// Rate limiters
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    }
});

const resetLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5
});

// Demo users
const users = [
    {
        username: "admin",
        name: "System Administrator",
        role: "Admin",
        password: bcrypt.hashSync("admin12345", 12)
    },
    {
        username: "supervisor",
        name: "IT Supervisor",
        role: "Supervisor",
        password: bcrypt.hashSync("super12345", 12)
    },
    {
        username: "technician",
        name: "IT Technician",
        role: "Technician",
        password: bcrypt.hashSync("tech12345", 12)
    }
];

const auditLogs = [];
const resetTokens = new Map();

// Audit logging
function addAuditLog(username, action, details = "") {
    auditLogs.unshift({
        username,
        action,
        details,
        timestamp: new Date().toISOString()
    });

    auditLogs.splice(200);
}

// Authentication middleware
function requireAuth(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Please sign in first."
        });
    }

    next();
}

// Admin middleware
function requireAdmin(req, res, next) {
    if (!req.session.user || req.session.user.role !== "Admin") {
        return res.status(403).json({
            success: false,
            message: "Admin permission required."
        });
    }

    next();
}

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// LOGIN
app.post("/api/login", loginLimiter, async (req, res) => {
    const validation = z.object({
        username: z.string().trim().min(1).max(50),
        password: z.string().min(1).max(100)
    }).safeParse(req.body);

    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Please enter your username and password."
        });
    }

    const { username, password } = validation.data;

    const user = users.find(u => u.username === username);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        addAuditLog(username, "LOGIN_FAILED", "Invalid credentials");

        return res.status(401).json({
            success: false,
            message: "Invalid username or password."
        });
    }

    req.session.regenerate(err => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Session creation failed."
            });
        }

        req.session.user = {
            username: user.username,
            name: user.name,
            role: user.role
        };

        addAuditLog(username, "LOGIN_SUCCESS", "Successful login");

        req.session.save(err => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to save session."
                });
            }

            res.json({
                success: true,
                message: "Login successful.",
                user: req.session.user
            });
        });
    });
});

// CHECK SESSION
app.get("/api/me", requireAuth, (req, res) => {
    res.json({
        success: true,
        user: req.session.user
    });
});

// FORGOT PASSWORD
app.post("/api/forgot-password", resetLimiter, (req, res) => {
    const validation = z.object({
        username: z.string().trim().min(1).max(50)
    }).safeParse(req.body);

    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid username."
        });
    }

    const { username } = validation.data;
    const user = users.find(u => u.username === username);

    const response = {
        success: true,
        message: "If the account exists, a reset token has been generated."
    };

    if (!user) {
        return res.json(response);
    }

    const token = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    resetTokens.set(username, {
        tokenHash,
        expires: Date.now() + 15 * 60 * 1000
    });

    addAuditLog(username, "PASSWORD_RESET_REQUEST");

    // Local demonstration only
    console.log("\nPASSWORD RESET TOKEN");
    console.log("Username:", username);
    console.log("Token:", token);
    console.log("Expires in 15 minutes\n");

    res.json(response);
});

// RESET PASSWORD
app.post("/api/reset-password", resetLimiter, async (req, res) => {
    const validation = z.object({
        token: z.string().min(20).max(200),
        password: z.string().min(8).max(100)
    }).safeParse(req.body);

    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid token or password. Password must have at least 8 characters."
        });
    }

    const { token, password } = validation.data;

    const submittedHash = crypto
        .createHash("sha256")
        .update(token)
        .digest();

    let matchedUsername = null;

    for (const [username, stored] of resetTokens.entries()) {
        const storedHash = Buffer.from(stored.tokenHash, "hex");

        if (
            storedHash.length === submittedHash.length &&
            crypto.timingSafeEqual(storedHash, submittedHash) &&
            stored.expires > Date.now()
        ) {
            matchedUsername = username;
            break;
        }
    }

    if (!matchedUsername) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired reset token."
        });
    }

    const user = users.find(u => u.username === matchedUsername);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found."
        });
    }

    user.password = await bcrypt.hash(password, 12);
    resetTokens.delete(matchedUsername);

    addAuditLog(
        matchedUsername,
        "PASSWORD_RESET_SUCCESS",
        "Password updated"
    );

    res.json({
        success: true,
        message: "Password changed successfully."
    });
});

// ADMIN AUDIT LOGS
app.get("/api/audit", requireAdmin, (req, res) => {
    res.json({
        success: true,
        logs: auditLogs
    });
});

// LOGOUT
app.post("/api/logout", requireAuth, (req, res) => {
    const username = req.session.user.username;

    addAuditLog(username, "LOGOUT");

    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Logout failed."
            });
        }

        res.clearCookie("it-system.sid");

        res.json({
            success: true,
            message: "Logged out."
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log("----------------------------------");
    console.log("Secure IT Management System");
    console.log(`Running: http://localhost:${PORT}`);
    console.log("----------------------------------");
});