import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ textAlign: 'center' }}>
            <h1>Annual to Monthly Income Calculator (2026)</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>
                Convert your annual income into monthly, biweekly, and weekly estimates
            </p>
        </header>
    );
};
