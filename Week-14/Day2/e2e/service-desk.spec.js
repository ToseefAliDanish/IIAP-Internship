import { test, expect } from "@playwright/test";

test("user can login and create an IT support ticket", async ({ page }) => {

  // Step 1: Open application
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "IT Service Desk" })
  ).toBeVisible();

  // Step 2: Enter login credentials
  await page.getByLabel("Username").fill("admin");

  await page.getByLabel("Password").fill("admin123");

  // Step 3: Login
  await page.getByRole("button", {
    name: "Sign In"
  }).click();

  // Step 4: Verify dashboard
  await expect(
    page.getByRole("heading", { name: "Airport IT Dashboard" })
  ).toBeVisible();

  // Step 5: Enter ticket information
  await page.getByLabel("Ticket Title").fill(
    "Boarding printer not working"
  );

  await page.getByLabel("Description").fill(
    "The boarding printer at counter 5 is not responding."
  );

  // Step 6: Create ticket
  await page.getByRole("button", {
    name: "Create Ticket"
  }).click();

  // Step 7: Verify ticket appears
  await expect(
    page.getByText("Boarding printer not working")
  ).toBeVisible();

  await expect(
    page.getByText("The boarding printer at counter 5 is not responding.")
  ).toBeVisible();

  await expect(
    page.getByText("Open")
  ).toBeVisible();

});