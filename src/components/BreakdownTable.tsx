import React from 'react';
import type { AnnualToMonthlyIncomeResult } from '../logic/annualToMonthlyIncomeCalculations';

interface BreakdownTableProps {
    result: AnnualToMonthlyIncomeResult;
}

const formatMoney = (val: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(val);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const incomeRows = [
        { label: 'Annual Income', value: formatMoney(result.annualIncome), isTotal: true },
        { label: 'Estimated Monthly Income', value: formatMoney(result.monthlyIncome), isTotal: false },
        { label: 'Estimated Biweekly Income', value: formatMoney(result.biweeklyIncome), isTotal: false },
        { label: 'Estimated Weekly Income', value: formatMoney(result.weeklyIncome), isTotal: false },
    ];

    const detailRows = [
        { label: 'Estimated Daily Income', value: formatMoney(result.dailyIncome), isTotal: false },
        { label: 'Estimated Hourly Equivalent', value: formatMoney(result.hourlyEquivalent), isTotal: false },
        { label: 'Months Per Year', value: '12', isTotal: false },
        { label: 'Biweekly Periods Per Year', value: '26', isTotal: false },
    ];

    const renderTable = (rows: Array<{ label: string; value: string; isTotal: boolean }>, isLast = false) => (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
            <tbody>
                {rows.map((row, idx) => (
                    <tr key={idx} style={{
                        borderBottom: (isLast && idx === rows.length - 1) ? 'none' : '1px solid var(--color-border)',
                        backgroundColor: idx % 2 === 0 ? 'transparent' : '#F8FAFC'
                    }}>
                        <td style={{ padding: 'var(--space-3) var(--space-6)', color: 'var(--color-text-secondary)' }}>
                            {row.label}
                        </td>
                        <td style={{
                            padding: 'var(--space-3) var(--space-6)',
                            textAlign: 'right',
                            fontWeight: row.isTotal ? 700 : 400,
                            color: row.isTotal ? 'var(--color-primary)' : 'inherit'
                        }}>
                            {row.value}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <div className="card" style={{ padding: '0' }}>
            {/* Income Breakdown Section */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1rem' }}>Estimated Income Breakdown</h3>
            </div>
            {renderTable(incomeRows)}

            {/* Details Section */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', borderTop: '1px solid var(--color-border)', background: '#F8FAFC' }}>
                <h3 style={{ fontSize: '1rem', color: 'var(--color-text-secondary)' }}>Additional Details</h3>
            </div>
            {renderTable(detailRows, true)}
        </div>
    );
};
