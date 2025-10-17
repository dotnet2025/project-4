from playwright.sync_api import sync_playwright, expect
import uuid

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    page.goto("http://localhost:3000")

    # Wait for the main content to load
    page.wait_for_selector('.container')

    # Take a screenshot of the initial page
    page.screenshot(path="jules-scratch/verification/01_initial_view.png")

    # Add a new expense
    expense_name = f"Test Expense {uuid.uuid4()}"
    page.get_by_label("Name").fill(expense_name)
    page.get_by_label("Cost").fill("100")
    page.get_by_label("Date").fill("2023-10-26")
    page.get_by_role("button", name="Add Expense").click()

    # Wait for the new expense to appear in the expense list
    expense_list = page.locator('div.mt-8:has-text("Expenses") ul')
    new_expense = expense_list.get_by_role('listitem').filter(has_text=expense_name)
    expect(new_expense).to_be_visible()

    # Take a screenshot after adding an expense
    page.screenshot(path="jules-scratch/verification/02_after_add.png")

    # Edit the new expense
    new_expense.get_by_role('button').nth(0).click()
    page.wait_for_selector("h3:has-text('Edit Expense')")
    updated_expense_name = f"Updated Test Expense {uuid.uuid4()}"
    page.get_by_label("Name").nth(1).fill(updated_expense_name)
    page.get_by_role("button", name="Save").click()

    # Wait for the edited expense to appear
    edited_expense = expense_list.get_by_role('listitem').filter(has_text=updated_expense_name)
    expect(edited_expense).to_be_visible()

    # Take a screenshot after editing an expense
    page.screenshot(path="jules-scratch/verification/03_after_edit.png")

    # Delete the expense
    edited_expense.get_by_role('button').nth(1).click()

    # Wait for the expense to be deleted
    expect(edited_expense).not_to_be_visible()

    # Take a screenshot after deleting an expense
    page.screenshot(path="jules-scratch/verification/04_after_delete.png")

    # Toggle to dark mode
    page.get_by_role("button").nth(0).click()

    # Take a screenshot of the dark mode
    page.screenshot(path="jules-scratch/verification/05_dark_mode.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)