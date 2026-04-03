import React from 'react';

function formatDateLabel(yearValue) {
  const date = new Date(yearValue);
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-GB', { month: 'short' }).toUpperCase();
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

function formatIndianCurrency(value) {
  const safeValue = Number(value || 0);
  return safeValue.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getAsset(statement, key) {
  return statement?.bs?.assets?.[key] ?? 0;
}

function getSubTotal(statement, key) {
  return statement?.bs?.subTotals?.[key] ?? 0;
}

const tableRows = [
  { type: 'section', label: 'Assets' },

  { type: 'group', label: 'Net Fixed Assets' },
  { type: 'item', label: 'Tangible Assets', key: 'tangible_assets', source: 'asset' },
  { type: 'item', label: 'Intangible Assets', key: 'intangible_assets', source: 'asset' },
  { type: 'total', label: 'Total Net Fixed Assets', key: 'net_fixed_assets', source: 'subtotal' },

  { type: 'group', label: 'Capital Work In Progress' },
  {
    type: 'item',
    label: 'Tangible Assets Capital Work In Progress',
    key: 'tangible_assets_capital_work_in_progress',
    source: 'asset'
  },
  {
    type: 'item',
    label: 'Intangible Assets Under Development',
    key: 'intangible_assets_under_development',
    source: 'asset'
  },
  { type: 'total', label: 'Capital Work In Progress', key: 'capital_wip', source: 'subtotal' },

  { type: 'group', label: 'Other Non-current Assets' },
  { type: 'item', label: 'Non Current Investments', key: 'noncurrent_investments', source: 'asset' },
  { type: 'item', label: 'Net Deferred Tax Assets', key: 'deferred_tax_assets_net', source: 'asset' },
  {
    type: 'item',
    label: 'Long Term Loans And Advances',
    key: 'long_term_loans_and_advances',
    source: 'asset'
  },
  { type: 'item', label: 'Other Non Current Assets', key: 'other_noncurrent_assets', source: 'asset' },
  {
    type: 'total',
    label: 'Total Other Non Current Assets',
    key: 'total_other_non_current_assets',
    source: 'subtotal'
  },

  { type: 'group', label: 'Current Assets' },
  { type: 'item', label: 'Current Investments', key: 'current_investments', source: 'asset' },
  { type: 'item', label: 'Inventories', key: 'inventories', source: 'asset' },
  { type: 'item', label: 'Trade Receivables', key: 'trade_receivables', source: 'asset' },
  { type: 'item', label: 'Cash And Bank Balances', key: 'cash_and_bank_balances', source: 'asset' },
  {
    type: 'item',
    label: 'Short Term Loans And Advances',
    key: 'short_term_loans_and_advances',
    source: 'asset'
  },
  { type: 'item', label: 'Other Current Assets', key: 'other_current_assets', source: 'asset' },
  { type: 'total', label: 'Total Current Assets', key: 'total_current_assets', source: 'subtotal' },

  { type: 'grandTotal', label: 'Total Assets', key: 'given_assets_total', source: 'asset' }
];

export default function FinancialTable({ statements }) {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #dbe2ea',
        overflowX: 'auto',
        overflowY: 'auto',
        maxHeight: '650px'
      }}
    >
      <table
        style={{
          width: '100%',
          minWidth: '1180px',
          borderCollapse: 'collapse',
          fontSize: '12px',
          color: '#334155'
        }}
      >
        <thead>
          <tr style={{ background: '#f7f9fc' }}>
            <th
              style={{
                position: 'sticky',
                left: 0,
                zIndex: 2,
                background: '#f7f9fc',
                minWidth: '270px',
                textAlign: 'left',
                padding: '10px 12px',
                borderBottom: '1px solid #dbe2ea',
                borderRight: '1px solid #e3e8ef',
                fontWeight: 700
              }}
            >
              Particulars
            </th>

            {statements.map((statement) => (
              <th
                key={statement.year}
                style={{
                  minWidth: '145px',
                  textAlign: 'center',
                  padding: '10px 8px',
                  borderBottom: '1px solid #dbe2ea',
                  borderRight: '1px solid #edf2f7',
                  fontWeight: 700,
                  color: '#5b6573',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ color: '#e45858', marginRight: '6px' }}>◔</span>
                {formatDateLabel(statement.year)}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {tableRows.map((row, rowIndex) => {
            if (row.type === 'section') {
              return (
                <tr key={`section-${rowIndex}`} style={{ background: '#f5f7fa' }}>
                  <td
                    style={{
                      position: 'sticky',
                      left: 0,
                      zIndex: 1,
                      background: '#f5f7fa',
                      padding: '10px 12px',
                      borderBottom: '1px solid #e3e8ef',
                      fontWeight: 700
                    }}
                  >
                    {row.label}
                  </td>
                  {statements.map((statement) => (
                    <td
                      key={`${row.label}-${statement.year}`}
                      style={{
                        borderBottom: '1px solid #e3e8ef'
                      }}
                    />
                  ))}
                </tr>
              );
            }

            if (row.type === 'group') {
              return (
                <tr key={`group-${rowIndex}`} style={{ background: '#fbfcfd' }}>
                  <td
                    style={{
                      position: 'sticky',
                      left: 0,
                      zIndex: 1,
                      background: '#fbfcfd',
                      padding: '11px 12px 7px',
                      borderBottom: '1px solid #e3e8ef',
                      fontWeight: 700,
                      color: '#1f2937'
                    }}
                  >
                    {row.label}
                  </td>
                  {statements.map((statement) => (
                    <td
                      key={`${row.label}-${statement.year}`}
                      style={{
                        borderBottom: '1px solid #e3e8ef'
                      }}
                    />
                  ))}
                </tr>
              );
            }

            return (
              <tr key={`${row.label}-${rowIndex}`} style={{ background: '#ffffff' }}>
                <td
                  style={{
                    position: 'sticky',
                    left: 0,
                    zIndex: 1,
                    background: '#ffffff',
                    padding: '10px 12px',
                    borderBottom: '1px solid #edf2f7',
                    borderRight: '1px solid #e8edf3',
                    fontWeight: row.type === 'item' ? 500 : 700,
                    color: row.type === 'item' ? '#4b5563' : '#1f2937'
                  }}
                >
                  {row.label}
                </td>

                {statements.map((statement) => {
                  const value =
                    row.source === 'subtotal'
                      ? getSubTotal(statement, row.key)
                      : getAsset(statement, row.key);

                  return (
                    <td
                      key={`${row.label}-${statement.year}`}
                      style={{
                        textAlign: 'right',
                        padding: '10px 12px',
                        borderBottom: '1px solid #edf2f7',
                        borderRight: '1px solid #f1f5f9',
                        fontWeight: row.type === 'item' ? 500 : 700,
                        color: '#334155',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {formatIndianCurrency(value)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}