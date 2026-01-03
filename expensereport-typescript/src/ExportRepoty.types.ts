export type ExpenseType = 'dinner' | 'breakfast' | 'car-rental'

export class Expense {
  type: ExpenseType
  amount: number
  constructor(type: ExpenseType, amount: number) {
    this.type = type
    this.amount = amount
  }
}
