type ExpenseType = 'dinner' | 'breakfast' | 'car-rental'

class Expense {
  type: ExpenseType
  amount: number
  constructor(type: ExpenseType, amount: number) {
    this.type = type
    this.amount = amount
  }
}

function getExpenseName(expense: Expense) {
  let expenseName = ''
  switch (expense.type) {
    case 'dinner':
      expenseName = 'Dinner'
      break
    case 'breakfast':
      expenseName = 'Breakfast'
      break
    case 'car-rental':
      expenseName = 'Car Rental'
      break
  }
  return expenseName
}

function generateReport(expenses: Expense[]) {
  let report = 'Expenses: ' + new Date().toISOString().substr(0, 10) + '\n'
  let totalExpenses = 0
  let mealExpenses = 0

  for (const expense of expenses) {
    if (expense.type == 'dinner' || expense.type == 'breakfast') {
      mealExpenses += expense.amount
    }

    const expenseName = getExpenseName(expense)

    const mealOverExpensesMarker =
      (expense.type == 'dinner' && expense.amount > 5000) ||
      (expense.type == 'breakfast' && expense.amount > 1000)
        ? 'X'
        : ' '

    report += expenseName + '\t' + expense.amount + '\t' + mealOverExpensesMarker + '\n'
    totalExpenses += expense.amount
  }

  report += 'Meal Expenses: ' + mealExpenses + '\n'
  report += 'Total Expenses: ' + totalExpenses + '\n'

  return report
}

function printReport(expenses: Expense[]): void {
  const report = generateReport(expenses)
  process.stdout.write(report)
}

export { printReport, Expense, ExpenseType }
