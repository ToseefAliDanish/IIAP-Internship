import { z } from "zod";

// 1. Calculate IT service charges
export function calculateServiceCharge(hours, rate) {
    if (hours < 0 || rate < 0) {
        throw new Error("Hours and rate cannot be negative");
    }

    return hours * rate;
}

// 2. Calculate discount
export function calculateDiscount(amount, percentage) {
    if (amount < 0 || percentage < 0 || percentage > 100) {
        throw new Error("Invalid discount values");
    }

    return amount - (amount * percentage / 100);
}

// 3. Validate username
export function validateUsername(username) {
    return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

// 4. Validate email
export function validateEmail(email) {
    return z.string().email().safeParse(email).success;
}

// 5. Check employee role
export function isAdmin(role) {
    return role === "Admin";
}

// 6. Check permissions
export function hasPermission(role, permission) {

    const permissions = {
        Admin: ["view", "create", "update", "delete"],
        Supervisor: ["view", "create", "update"],
        Technician: ["view"]
    };

    return permissions[role]?.includes(permission) ?? false;
}

// 7. Generate ticket priority
export function getTicketPriority(hours) {
    if (hours < 0) {
        throw new Error("Hours cannot be negative");
    }

    if (hours >= 8) return "Critical";
    if (hours >= 4) return "High";
    if (hours >= 2) return "Medium";

    return "Low";
}

// 8. Calculate resolution time
export function calculateResolutionTime(createdAt, resolvedAt) {

    const start = new Date(createdAt);
    const end = new Date(resolvedAt);

    if (
        Number.isNaN(start.getTime()) ||
        Number.isNaN(end.getTime()) ||
        end < start
    ) {
        throw new Error("Invalid resolution dates");
    }

    return (end - start) / (1000 * 60 * 60);
}