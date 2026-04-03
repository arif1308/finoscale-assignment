import React, { useEffect, useMemo, useState } from 'react';
import FinancialTable from './components/FinancialTable';
import AddYearModal from './components/AddYearModal';
import { initialFinancialData } from './data/financialData';

function sortStatementsAscending(financialStatements) {
  return [...financialStatements].sort((left, right) => left.year.localeCompare(right.year));
}

const STORAGE_KEY = 'finoscale-financial-statements';

const navItems = [
  { id: 'flags', icon: '⚐' },
  { id: 'docs', icon: '⌘' },
  { id: 'users', icon: '◔' },
  { id: 'money', icon: '₹' },
  { id: 'star', icon: '☆' },
  { id: 'financials', icon: '▥' },
  { id: 'clock', icon: '◷' },
  { id: 'circle', icon: '◌' },
  { id: 'link', icon: '⌁' },
  { id: 'card', icon: '◫' },
  { id: 'settings', icon: '⚙' }
];

function PlaceholderCard({ title }) {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #dbe2ea',
        borderRadius: '8px',
        padding: '24px',
        color: '#334155',
        fontWeight: 600
      }}
    >
      {title} section
    </div>
  );
}

function BrandLogo() {
  return (
    <div
      style={{
        width: '22px',
        height: '22px',
        borderRadius: '6px',
        background: '#ffffff',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}
    >
      <div
        style={{
          width: '11px',
          height: '11px',
          borderRadius: '50%',
          border: '2px solid #4b1d6b',
          borderTopColor: 'transparent',
          transform: 'rotate(-25deg)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '6px',
          height: '2px',
          background: '#4b1d6b',
          borderRadius: '2px',
          right: '4px',
          top: '10px',
          transform: 'rotate(-30deg)'
        }}
      />
    </div>
  );
}

export default function App() {
  const [statements, setStatements] = useState(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      try {
        return sortStatementsAscending(JSON.parse(savedData));
      } catch (error) {
        return sortStatementsAscending(initialFinancialData);
      }
    }

    return sortStatementsAscending(initialFinancialData);
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('financials');

  const existingYears = useMemo(() => statements.map((statement) => statement.year), [statements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statements));
  }, [statements]);

  function handleAddStatement(newStatement) {
    setStatements((prev) => sortStatementsAscending([...prev, newStatement]));
  }

  function handleResetData() {
    const baseData = sortStatementsAscending(initialFinancialData);
    setStatements(baseData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(baseData));
  }

  function renderContent() {
    if (activeNav !== 'financials') {
      return <PlaceholderCard title={activeNav} />;
    }

    return (
      <div
        style={{
          background: '#dfe7ef',
          borderLeft: '1px solid #d5dde7',
          borderRight: '1px solid #d5dde7',
          borderBottom: '1px solid #d5dde7',
          padding: '14px'
        }}
      >
        <div
          style={{
            background: '#ffffff',
            borderRadius: '4px',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            marginBottom: '10px',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#28b44b',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#425466',
                letterSpacing: '0.2px'
              }}
            >
              FLEMING LABORATORIES LIMITED
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={handleResetData}
              style={{
                background: '#e2e8f0',
                color: '#334155',
                border: 'none',
                borderRadius: '5px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Reset
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              style={{
                background: '#7b58b5',
                color: '#ffffff',
                border: 'none',
                borderRadius: '5px',
                padding: '8px 14px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Add Latest Year Financials
            </button>
          </div>
        </div>

        <FinancialTable statements={statements} />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f3f5f8',
        fontFamily: 'Arial, sans-serif',
        display: 'flex'
      }}
    >
      <aside
        style={{
          width: '64px',
          background: '#ffffff',
          borderRight: '1px solid #d9e0e7',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <div
          style={{
            width: '100%',
            height: '46px',
            background: '#4b1d6b',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px'
          }}
        >
          ≡
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            paddingTop: '14px',
            width: '100%'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: isActive ? '#7c57bf' : '#8b97a8',
                  fontSize: '18px',
                  display: 'flex',
                  justifyContent: 'center',
                  position: 'relative',
                  padding: '6px 0'
                }}
                title={item.id}
              >
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '3px',
                      background: '#7c57bf'
                    }}
                  />
                )}
                {item.icon}
              </button>
            );
          })}
        </div>
      </aside>

      <main style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            height: '46px',
            background: '#4b1d6b',
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            color: '#ffffff'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BrandLogo />
            <span style={{ fontSize: '14px', fontWeight: 700 }}>finoscale</span>
          </div>
        </div>

        <div style={{ padding: '0 14px 14px 14px' }}>
          {renderContent()}
        </div>
      </main>

      <AddYearModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddStatement}
        existingYears={existingYears}
      />
    </div>
  );
}