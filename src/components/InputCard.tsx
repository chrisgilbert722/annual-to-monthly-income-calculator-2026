import React from 'react';
import type { AnnualToMonthlyIncomeInput } from '../logic/annualToMonthlyIncomeCalculations';

interface InputCardProps {
    values: AnnualToMonthlyIncomeInput;
    onChange: (field: keyof AnnualToMonthlyIncomeInput, value: number | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {/* Annual Income */}
                <div>
                    <label htmlFor="annualIncome">Annual Income ($)</label>
                    <input
                        type="number"
                        id="annualIncome"
                        value={values.annualIncome}
                        onChange={(e) => onChange('annualIncome', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="1000"
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Your total annual salary or income before taxes
                    </span>
                </div>
            </div>
        </div>
    );
};
