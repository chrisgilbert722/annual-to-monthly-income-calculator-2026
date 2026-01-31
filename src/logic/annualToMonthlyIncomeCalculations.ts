export interface AnnualToMonthlyIncomeInput {
    annualIncome: number;
}

export interface AnnualToMonthlyIncomeResult {
    annualIncome: number;
    monthlyIncome: number;
    biweeklyIncome: number;
    weeklyIncome: number;
    dailyIncome: number;
    hourlyEquivalent: number;
    message: string;
}

export function calculateAnnualToMonthlyIncome(input: AnnualToMonthlyIncomeInput): AnnualToMonthlyIncomeResult {
    const { annualIncome } = input;

    if (annualIncome <= 0) {
        return {
            annualIncome: 0,
            monthlyIncome: 0,
            biweeklyIncome: 0,
            weeklyIncome: 0,
            dailyIncome: 0,
            hourlyEquivalent: 0,
            message: 'Enter your annual income to see estimates'
        };
    }

    // Monthly: annual / 12 months
    const monthlyIncome = annualIncome / 12;

    // Biweekly: annual / 26 pay periods
    const biweeklyIncome = annualIncome / 26;

    // Weekly: annual / 52 weeks
    const weeklyIncome = annualIncome / 52;

    // Daily: annual / 260 working days (52 weeks * 5 days)
    const dailyIncome = annualIncome / 260;

    // Hourly equivalent: annual / 2080 hours (52 weeks * 40 hours)
    const hourlyEquivalent = annualIncome / 2080;

    // Generate message
    let message = '';
    if (annualIncome >= 100000) {
        message = 'Estimated income breakdown for your annual salary';
    } else if (annualIncome >= 50000) {
        message = 'View your estimated income by pay period';
    } else {
        message = 'Estimated income converted to different pay periods';
    }

    return {
        annualIncome,
        monthlyIncome,
        biweeklyIncome,
        weeklyIncome,
        dailyIncome,
        hourlyEquivalent,
        message
    };
}
