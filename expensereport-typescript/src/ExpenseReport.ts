import { Expense, ExpenseType } from './ExportRepoty.types'

function getExpenseName(expenseType: ExpenseType) {
  switch (expenseType) {
    case 'dinner':
      return 'Dinner'
    case 'breakfast':
      return 'Breakfast'
    case 'car-rental':
      return 'Car Rental'
  }
}

function getMealOverExpensesMarker(expense: Expense) {
  return (expense.type == 'dinner' && expense.amount > 5000) ||
    (expense.type == 'breakfast' && expense.amount > 1000)
    ? 'X'
    : ' '
}

function calculateMealExpenses(expenses: Expense[]) {
  let mealExpenses = 0
  for (const expense of expenses) {
    if (expense.type == 'dinner' || expense.type == 'breakfast') {
      mealExpenses += expense.amount
    }
  }
  return mealExpenses
}

function calculateTotalExpenses(expenses: Expense[]) {
  let totalExpenses = 0
  for (const expense of expenses) {
    totalExpenses += expense.amount
  }
  return totalExpenses
}

function getExpenseReportRow(expense: Expense) {
  const expenseName = getExpenseName(expense.type)
  const mealOverExpensesMarker = getMealOverExpensesMarker(expense)
  return expenseName + '\t' + expense.amount + '\t' + mealOverExpensesMarker + '\n'
}

function getReportHeader() {
  return 'Expenses: ' + new Date().toISOString().substr(0, 10) + '\n'
}

function getReportFooter(mealExpenses: number, totalExpenses: number) {
  return 'Meal Expenses: ' + mealExpenses + '\n' + 'Total Expenses: ' + totalExpenses + '\n'
}

function getReportBody(expenses: Expense[]) {
  let body = ''
  for (const expense of expenses) {
    body += getExpenseReportRow(expense)
  }
  return body
}

function layoutReport(header: string, body: string, footer: string) {
  return header + body + footer
}

function generateReport(expenses: Expense[]) {
  const mealExpenses = calculateMealExpenses(expenses)
  const totalExpenses = calculateTotalExpenses(expenses)

  const header = getReportHeader()

  const body = getReportBody(expenses)

  const footer = getReportFooter(mealExpenses, totalExpenses)

  return layoutReport(header, body, footer)
}

function printReport(expenses: Expense[]): void {
  const report = generateReport(expenses)
  process.stdout.write(report)
}

export { printReport, Expense, ExpenseType }
