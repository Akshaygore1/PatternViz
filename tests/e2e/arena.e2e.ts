import { expect, test } from "@playwright/test";

test("command deck supports both themes without horizontal overflow", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("patternviz-theme", "light"));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "The Missing Complement", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Daily ops" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sector map" })).toBeVisible();

  const soundToggle = page.getByRole("button", { name: "Enable arena sound effects" });
  await soundToggle.click();
  await expect(page.getByRole("button", { name: "Disable arena sound effects" })).toHaveAttribute("aria-pressed", "true");

  const themeToggle = page.getByRole("button", { name: /Switch to (dark|light) theme/ });
  await themeToggle.click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await themeToggle.click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBe(dimensions.clientWidth);
});

test("code arena terminates runaway code and awards mastery after a valid submission", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/cases/contains-duplicate");

  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Which loadout fits the mission?" })).toBeVisible();
  await page.keyboard.press("1");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Start simulation →" })).toBeVisible();
  await page.keyboard.press("Enter");

  await page.getByRole("radio", { name: "Add 1 to the set and continue" }).click();
  await page.getByRole("radio", { name: "Set contains {1}" }).click();
  await page.getByRole("button", { name: "Confirm prediction" }).click();
  await page.getByRole("button", { name: "Next checkpoint →" }).click();
  await page.getByRole("radio", { name: "1 is already in the set — return true" }).click();
  await page.getByRole("radio", { name: "1 at index 3" }).click();
  await page.getByRole("button", { name: "Confirm prediction" }).click();
  await page.getByRole("button", { name: "Check the bug →" }).click();

  await page.getByRole("radio", { name: "Each includes() call scans the entire seen-so-far array, making the whole algorithm O(n²)." }).click();
  await page.getByRole("button", { name: "Confirm finding" }).click();
  await page.getByRole("button", { name: "Build debrief →" }).click();
  await page.getByRole("radio", { name: "a hash set to record seen values" }).click();
  await page.getByRole("radio", { name: "the set holds every distinct value seen so far" }).click();
  await page.getByRole("radio", { name: "O(n) time and O(n) space" }).click();
  await page.getByRole("button", { name: "Clear theory · enter code arena" }).click();

  await expect(page.getByRole("heading", { name: "Make the solution survive contact." })).toBeVisible();
  const editor = page.getByRole("textbox");

  await editor.fill("function nope() {}");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(editor).toContainText("function containsDuplicate(nums)");
  await editor.fill("function containsDuplicate() { while (true) {} }");
  await page.getByRole("heading", { name: "Make the solution survive contact." }).click();
  await page.keyboard.press("r");
  await expect(page.getByText("Execution exceeded the two-second arena limit.")).toBeVisible({ timeout: 4_000 });

  await editor.fill("function containsDuplicate(nums) { return new Set(nums).size !== nums.length; }");
  await editor.press("ControlOrMeta+Enter");
  await expect(page.getByRole("heading", { name: "Protocol verified." })).toBeVisible();
  await expect(page.getByText("125")).toBeVisible();
});
