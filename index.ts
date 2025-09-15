import readline from 'node:readline/promises';
import OpenAI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import type {
    ExpenseEntry,
    IncomeEntry,
    ExpenseParams,
    AddExpenseParams,
    AddIncomeParams
} from './types';

// Database arrays with proper typing
const expenseDB: ExpenseEntry[] = [];
const incomeDB: IncomeEntry[] = [];

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function callAgent(): Promise<void> {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    const messages: ChatCompletionMessageParam[] = [
        {
            role: 'system',
            content: `You are Lukas, a friendly and knowledgeable personal finance assistant. Your role is to help the user manage their money effectively.
            You have access to following tools:
            1. getTotalExpense({from, to}): string // Get total expense for a time period.
            2. getTotalIncome({from, to}): string // Get total income for a time period.
            3. getTotalBalance(): string // Get current total balance (income - expenses).
            4. addExpense({name, amount}): string // Add new expense to the expense database.
            5. addIncome({name, amount}): string // Add new income to income database.
            6. getMoneyBalance(): string // Get remaining money balance from database.

            current datetime: ${new Date().toUTCString()}`,
        },
    ];

    // this is for user prompt loop
    while (true) {
        const question: string = await rl.question('User: ');

        if (question === 'bye') {
            break;
        }

        messages.push({
            role: 'user',
            content: question,
        });

        while (true) {
            const completion = await openai.chat.completions.create({
                messages: messages,
                model: 'gpt-4o-mini',
                tools: [
                    {
                        type: 'function',
                        function: {
                            name: 'getTotalExpense',
                            description: 'Get total expense from date to date.',
                            parameters: {
                                type: 'object',
                                properties: {
                                    from: {
                                        type: 'string',
                                        description: 'From date to get the expense.',
                                    },
                                    to: {
                                        type: 'string',
                                        description: 'To date to get the expense.',
                                    },
                                },
                            },
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'getTotalIncome',
                            description: 'Get total income from date to date.',
                            parameters: {
                                type: 'object',
                                properties: {
                                    from: {
                                        type: 'string',
                                        description: 'From date to get the income.',
                                    },
                                    to: {
                                        type: 'string',
                                        description: 'To date to get the income.',
                                    },
                                },
                            },
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'getTotalBalance',
                            description: 'Get current total balance (total income minus total expenses).',
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'addExpense',
                            description: 'Add new expense entry to the expense database.',
                            parameters: {
                                type: 'object',
                                properties: {
                                    name: {
                                        type: 'string',
                                        description: 'Name of the expense. e.g., Bought an iphone',
                                    },
                                    amount: {
                                        type: 'string',
                                        description: 'Amount of the expense.',
                                    },
                                },
                            },
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'addIncome',
                            description: 'Add new income entry to income database',
                            parameters: {
                                type: 'object',
                                properties: {
                                    name: {
                                        type: 'string',
                                        description: 'Name of the income. e.g., Got salary',
                                    },
                                    amount: {
                                        type: 'string',
                                        description: 'Amount of the income.',
                                    },
                                },
                            },
                        },
                    },
                    {
                        type: 'function',
                        function: {
                            name: 'getMoneyBalance',
                            description: 'Get remaining money balance from database.',
                        },
                    },
                ],
            });

            const choice = completion.choices[0];
            if (!choice?.message) {
                console.log('Error: No response from AI');
                break;
            }

            messages.push(choice.message);

            const toolCalls = choice.message.tool_calls;
            if (!toolCalls) {
                console.log(`Assistant: ${choice.message.content}`);
                break;
            }

            for (const tool of toolCalls) {
                const functionName: string = tool.function.name;
                const functionArgs: string = tool.function.arguments;

                let result: string = '';
                if (functionName === 'getTotalExpense') {
                    result = getTotalExpense(JSON.parse(functionArgs) as ExpenseParams);
                } else if (functionName === 'getTotalIncome') {
                    result = getTotalIncome(JSON.parse(functionArgs) as ExpenseParams);
                } else if (functionName === 'getTotalBalance') {
                    result = getTotalBalance();
                } else if (functionName === 'addExpense') {
                    result = addExpense(JSON.parse(functionArgs) as AddExpenseParams);
                } else if (functionName === 'addIncome') {
                    result = addIncome(JSON.parse(functionArgs) as AddIncomeParams);
                } else if (functionName === 'getMoneyBalance') {
                    result = getMoneyBalance();
                }

                messages.push({
                    role: 'tool',
                    content: result,
                    tool_call_id: tool.id,
                });
            }
        }
    }

    rl.close();
}

callAgent();

/**
 * Get total expense for a given time period
 */
function getTotalExpense({ from, to }: ExpenseParams): string {
    const expense: number = expenseDB.reduce((acc: number, item: ExpenseEntry) => {
        return acc + item.amount;
    }, 0);
    return `WON ${expense}`;
}

/**
 * Get total income for a given time period
 */
function getTotalIncome({ from, to }: ExpenseParams): string {
    const income: number = incomeDB.reduce((acc: number, item: IncomeEntry) => {
        return acc + item.amount;
    }, 0);
    return `WON ${income}`;
}

/**
 * Get total balance (alias for getMoneyBalance for consistency with other total functions)
 */
function getTotalBalance(): string {
    const totalIncome: number = incomeDB.reduce((acc: number, item: IncomeEntry) => acc + item.amount, 0);
    const totalExpense: number = expenseDB.reduce((acc: number, item: ExpenseEntry) => acc + item.amount, 0);
    const balance = totalIncome - totalExpense;
    
    return `WON ${balance}`;
}

/**
 * Add a new expense insert to the database
 */
function addExpense({ name, amount }: AddExpenseParams): string {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
        return 'Error: Amount must be a positive number.';
    }
    expenseDB.push({ name, amount: amountNum });
    return `WON ${amountNum} Added to the expense database.`;
}

/**
 * Add a new income insert to the database
 */
function addIncome({ name, amount }: AddIncomeParams): string {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
        return 'Error: Amount must be a positive number.';
    }
    incomeDB.push({ name, amount: amountNum });
    return `WON ${amountNum} Added to the income database.`;
}

/**
 * Get the current money balance from the database (total income - total expenses)
 */
function getMoneyBalance(): string {
    const totalIncome: number = incomeDB.reduce((acc: number, item: IncomeEntry) => acc + item.amount, 0);
    const totalExpense: number = expenseDB.reduce((acc: number, item: ExpenseEntry) => acc + item.amount, 0);

    return `WON ${totalIncome - totalExpense}`;
}
