import { describe, test, expect, vi } from "vitest";

import {
    calculateServiceCharge,
    calculateDiscount,
    validateUsername,
    validateEmail,
    isAdmin,
    hasPermission,
    getTicketPriority,
    calculateResolutionTime
} from "../src/business.js";


// ========================================
// 1. SERVICE CHARGE TESTS
// ========================================

describe("Service Charge", () => {

    test("should calculate service charge", () => {
        expect(calculateServiceCharge(5, 500)).toBe(2500);
    });

    test("should return zero when hours are zero", () => {
        expect(calculateServiceCharge(0, 500)).toBe(0);
    });

    test("should reject negative hours", () => {
        expect(() => calculateServiceCharge(-5, 500))
            .toThrow("Hours and rate cannot be negative");
    });

});


// ========================================
// 2. DISCOUNT TESTS
// ========================================

describe("Discount Calculation", () => {

    test("should calculate 10 percent discount", () => {
        expect(calculateDiscount(1000, 10)).toBe(900);
    });

    test("should return original amount for zero discount", () => {
        expect(calculateDiscount(1000, 0)).toBe(1000);
    });

    test("should return zero for 100 percent discount", () => {
        expect(calculateDiscount(1000, 100)).toBe(0);
    });

    test("should reject discount greater than 100", () => {
        expect(() => calculateDiscount(1000, 120))
            .toThrow("Invalid discount values");
    });

});


// ========================================
// 3. USERNAME VALIDATION
// ========================================

describe("Username Validation", () => {

    test("should accept valid username", () => {
        expect(validateUsername("admin123")).toBe(true);
    });

    test("should reject short username", () => {
        expect(validateUsername("ab")).toBe(false);
    });

    test("should reject spaces", () => {
        expect(validateUsername("admin user")).toBe(false);
    });

});


// ========================================
// 4. EMAIL VALIDATION
// ========================================

describe("Email Validation", () => {

    test("should accept valid email", () => {
        expect(validateEmail("admin@example.com")).toBe(true);
    });

    test("should reject invalid email", () => {
        expect(validateEmail("admin-email")).toBe(false);
    });

});


// ========================================
// 5. ROLE TESTS
// ========================================

describe("Role Management", () => {

    test("should identify Admin", () => {
        expect(isAdmin("Admin")).toBe(true);
    });

    test("should reject Technician as Admin", () => {
        expect(isAdmin("Technician")).toBe(false);
    });

});


// ========================================
// 6. PERMISSION TESTS
// ========================================

describe("Permission Management", () => {

    test("Admin should have delete permission", () => {
        expect(hasPermission("Admin", "delete")).toBe(true);
    });

    test("Supervisor should have update permission", () => {
        expect(hasPermission("Supervisor", "update")).toBe(true);
    });

    test("Technician should not have delete permission", () => {
        expect(hasPermission("Technician", "delete")).toBe(false);
    });

    test("Unknown role should have no permissions", () => {
        expect(hasPermission("Guest", "view")).toBe(false);
    });

});


// ========================================
// 7. TICKET PRIORITY TESTS
// ========================================

describe("Ticket Priority", () => {

    test("should assign Low priority", () => {
        expect(getTicketPriority(1)).toBe("Low");
    });

    test("should assign Medium priority", () => {
        expect(getTicketPriority(2)).toBe("Medium");
    });

    test("should assign High priority", () => {
        expect(getTicketPriority(4)).toBe("High");
    });

    test("should assign Critical priority", () => {
        expect(getTicketPriority(8)).toBe("Critical");
    });

});


// ========================================
// 8. RESOLUTION TIME TEST
// ========================================

describe("Resolution Time", () => {

    test("should calculate resolution time in hours", () => {

        const result = calculateResolutionTime(
            "2026-11-23T08:00:00Z",
            "2026-11-23T12:00:00Z"
        );

        expect(result).toBe(4);

    });

    test("should reject invalid dates", () => {

        expect(() => calculateResolutionTime(
            "invalid-date",
            "2026-11-23T12:00:00Z"
        )).toThrow("Invalid resolution dates");

    });

});


// ========================================
// 9. MOCKING TEST
// ========================================

describe("Mocking Database", () => {

    test("should call database function with username", async () => {

        const mockDatabase = {
            findUser: vi.fn().mockResolvedValue({
                username: "admin",
                role: "Admin"
            })
        };

        const result = await mockDatabase.findUser("admin");

        expect(result.role).toBe("Admin");

        expect(mockDatabase.findUser)
            .toHaveBeenCalledWith("admin");

    });

});