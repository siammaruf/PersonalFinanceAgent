# Personal Finance Agent

A smart AI-powered personal finance assistant built with TypeScript, Bun, and OpenAI's GPT-4o-mini. Meet **Lukas**, your friendly financial companion who helps you manage expenses, income, and track your financial health through natural conversation.

## 🤖 Meet Lukas

Lukas is an intelligent finance assistant that can:
- Track your expenses and income
- Calculate your financial balance
- Provide insights into your spending patterns
- Help you manage your money effectively through natural language conversations

## ✨ Features

- **💰 Expense Management**: Add and track all your expenses
- **📈 Income Tracking**: Monitor your income sources
- **🧮 Balance Calculation**: Get real-time balance updates
- **📊 Financial Insights**: View total expenses, income, and balance
- **🗣️ Natural Language Interface**: Chat with Lukas in plain English
- **⚡ Real-time Processing**: Instant responses and calculations
- **🔄 Interactive Loop**: Continuous conversation until you say "bye"

## 🛠️ Tech Stack

- **Runtime**: [Bun](https://bun.sh/) - Fast JavaScript runtime
- **Language**: TypeScript for type safety
- **AI Model**: OpenAI GPT-4o-mini
- **Architecture**: Function calling with tool-based interactions

## 📋 Prerequisites

- [Bun](https://bun.sh/) installed on your system
- OpenAI API key

## 🚀 Quick Start

### 1. Install Dependencies

```bash
bun install
```

### 2. Set Up Environment Variables

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Run the Application

```bash
# Development mode (with hot reload)
bun run dev

# Or normal execution
bun run start
```

## 📖 Usage

Once the application starts, you'll see a prompt where you can chat with Lukas:

```
User: 
```

### Example Conversations

```
User: Add an expense of 5000 won for groceries
Assistant: I've added WON 5000.0 to your expense database for groceries.

User: I got my salary of 3000000 won
Assistant: Great! I've added WON 3000000.0 to your income database.

User: What's my current balance?
Assistant: Your current balance is WON 2995000.

User: Show me my total expenses
Assistant: Your total expenses are WON 5000.

User: bye
# Application exits
```

## 🔧 Available Commands

### NPM Scripts

```bash
# Development with hot reload
bun run dev

# Normal execution  
bun run start

# Build for production
bun run build

# Create standalone executable
bun run build:exe

# Type checking only
bun run type-check
```

## 🛠️ Available Tools

Lukas has access to these financial tools:

1. **`getTotalExpense`** - Calculate total expenses for a time period
2. **`getTotalIncome`** - Calculate total income for a time period  
3. **`getTotalBalance`** - Get current balance (income - expenses)
4. **`addExpense`** - Add new expense entries
5. **`addIncome`** - Add new income entries
6. **`getMoneyBalance`** - Alternative balance calculation

## 📁 Project Structure

```
PersonalFinanceAgent/
├── index.ts          # Main application file
├── types.ts          # TypeScript type definitions
├── package.json      # Project configuration and scripts
├── tsconfig.json     # TypeScript configuration
├── bun.lockb        # Dependency lock file
└── README.md        # This file
```

## 🎯 Core Functions

### Financial Operations
- **Add Expense**: `addExpense({ name, amount })`
- **Add Income**: `addIncome({ name, amount })`
- **Get Balance**: `getMoneyBalance()` or `getTotalBalance()`
- **Get Totals**: `getTotalExpense()`, `getTotalIncome()`

### Data Storage
- In-memory arrays for expenses and income
- Persistent during session (resets on restart)
- Type-safe with TypeScript interfaces

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key for GPT-4o-mini | ✅ Yes |

## 🚧 Development

### Adding New Features

1. **Add Types**: Update `types.ts` with new interfaces
2. **Add Functions**: Create new financial functions in `index.ts`
3. **Update Tools**: Add new tools to the OpenAI function definitions
4. **Handle Calls**: Add function call handling in the main loop

### Type Safety

The project uses TypeScript for full type safety:
- All function parameters are typed
- Database entries use proper interfaces
- OpenAI API responses are properly typed

## 🎨 Customization

### Change Currency
Update the currency symbol in all return statements:
```typescript
return `USD ${amount}`; // Instead of WON
```

### Modify AI Assistant
Update the system message in `callAgent()` function to change Lukas's personality or capabilities.

### Add Persistence
Replace in-memory arrays with database connections for persistent storage.

## 📊 Example Workflows

### Monthly Budget Tracking
1. Add your monthly salary: "I got my salary of 5000000 won"
2. Track daily expenses: "I spent 50000 won on lunch"
3. Check balance regularly: "What's my current balance?"

### Expense Analysis
1. Add various expenses throughout the month
2. Check total expenses: "Show me my total expenses"
3. Compare with income: "What's my total income vs expenses?"

## 🐛 Troubleshooting

### Common Issues

1. **"Cannot find module 'openai'"**
   - Run `bun install` to install dependencies

2. **"Error: No response from AI"**
   - Check your OpenAI API key
   - Verify internet connection
   - Ensure you have API credits

3. **TypeScript errors**
   - Run `bun run type-check` to see detailed errors
   - Check that all imports are correct

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Add type definitions if needed
5. Test your changes
6. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for the GPT-4o-mini model
- [Bun](https://bun.sh/) for the fast JavaScript runtime
- TypeScript team for excellent type safety

---

This project was created using `bun init` in bun v1.2.19. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

**Happy budgeting with Lukas! 💰✨**
