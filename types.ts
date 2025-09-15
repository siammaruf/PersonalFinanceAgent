/**
 * Type definitions for Personal Finance Agent
 */

export interface ExpenseEntry {
    name: string;
    amount: number;
}

export interface IncomeEntry {
    name: string;
    amount: number;
}

export interface ExpenseParams {
    from: string;
    to: string;
}

export interface AddExpenseParams {
    name: string;
    amount: string;
}

export interface AddIncomeParams {
    name: string;
    amount: string;
}