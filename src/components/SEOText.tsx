import React from 'react';

export const SEOText: React.FC = () => {
    return (
        <div className="card" style={{ background: '#F8FAFC' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                This calculator converts your annual income into monthly, biweekly, and weekly estimates
                based on standard pay period divisions. Monthly income is calculated by dividing annual
                income by 12, biweekly by 26 pay periods, and weekly by 52 weeks. These figures are
                estimates only and actual income varies based on pay schedule, deductions, bonuses,
                and employer policies. This tool provides general estimates for budgeting purposes.
            </p>
        </div>
    );
};
