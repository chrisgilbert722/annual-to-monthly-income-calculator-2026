import React from 'react';
import type { AnnualToMonthlyIncomeInput } from '../logic/annualToMonthlyIncomeCalculations';

interface ScenarioControlsProps {
    values: AnnualToMonthlyIncomeInput;
    onChange: (field: keyof AnnualToMonthlyIncomeInput, value: number | boolean) => void;
}

export const ScenarioControls: React.FC<ScenarioControlsProps> = ({ values, onChange }) => {
    const incomeOptions = [
        { label: '$40K', value: 40000 },
        { label: '$60K', value: 60000 },
        { label: '$80K', value: 80000 },
        { label: '$100K', value: 100000 },
    ];

    return (
        <div className="card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Quick Adjustments</h3>

            {/* Income Quick Select */}
            <div>
                <label style={{ marginBottom: 'var(--space-2)' }}>Annual Income</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {incomeOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange('annualIncome', option.value)}
                            style={{
                                flex: 1,
                                padding: 'var(--space-2) var(--space-3)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                border: '1px solid',
                                borderColor: values.annualIncome === option.value ? 'var(--color-primary)' : 'var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                background: values.annualIncome === option.value ? 'var(--color-primary)' : 'transparent',
                                color: values.annualIncome === option.value ? '#fff' : 'var(--color-text-primary)',
                                cursor: 'pointer'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
