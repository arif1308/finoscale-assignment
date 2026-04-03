import React, { useMemo, useState } from 'react';

const assetFields = [
  { key: 'tangible_assets', label: 'Tangible Assets' },
  { key: 'intangible_assets', label: 'Intangible Assets' },
  { key: 'tangible_assets_capital_work_in_progress', label: 'Tangible Assets Capital Work In Progress' },
  { key: 'intangible_assets_under_development', label: 'Intangible Assets Under Development' },
  { key: 'noncurrent_investments', label: 'Non Current Investments' },
  { key: 'deferred_tax_assets_net', label: 'Net Deferred Tax Assets' },
  { key: 'long_term_loans_and_advances', label: 'Long Term Loans And Advances' },
  { key: 'other_noncurrent_assets', label: 'Other Non Current Assets' },
  { key: 'current_investments', label: 'Current Investments' },
  { key: 'inventories', label: 'Inventories' },
  { key: 'trade_receivables', label: 'Trade Receivables' },
  { key: 'cash_and_bank_balances', label: 'Cash And Bank Balances' },
  { key: 'short_term_loans_and_advances', label: 'Short Term Loans And Advances' },
  { key: 'other_current_assets', label: 'Other Current Assets' }
];

function makeInitialForm() {
  const form = {
    year: '2025-03-31'
  };

  for (let i = 0; i < assetFields.length; i++) {
    form[assetFields[i].key] = '';
  }

  return form;
}

function toNumber(value) {
  if (value === '' || value === null || value === undefined) {
    return 0;
  }
  return Number(value);
}

export default function AddYearModal({ isOpen, onClose, onSubmit, existingYears }) {
  const [form, setForm] = useState(makeInitialForm());

  const existingYearSet = useMemo(() => new Set(existingYears || []), [existingYears]);

  if (!isOpen) {
    return null;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.year) {
      alert('Please enter year');
      return;
    }

    if (existingYearSet.has(form.year)) {
      alert('This year already exists');
      return;
    }

    const tangibleAssets = toNumber(form.tangible_assets);
    const intangibleAssets = toNumber(form.intangible_assets);
    const tangibleCwip = toNumber(form.tangible_assets_capital_work_in_progress);
    const intangibleDev = toNumber(form.intangible_assets_under_development);
    const nonCurrentInvestments = toNumber(form.noncurrent_investments);
    const deferredTax = toNumber(form.deferred_tax_assets_net);
    const longTermLoans = toNumber(form.long_term_loans_and_advances);
    const otherNonCurrentAssets = toNumber(form.other_noncurrent_assets);
    const currentInvestments = toNumber(form.current_investments);
    const inventories = toNumber(form.inventories);
    const tradeReceivables = toNumber(form.trade_receivables);
    const cashAndBankBalances = toNumber(form.cash_and_bank_balances);
    const shortTermLoans = toNumber(form.short_term_loans_and_advances);
    const otherCurrentAssets = toNumber(form.other_current_assets);

    const totalNetFixedAssets = tangibleAssets + intangibleAssets;
    const capitalWip = tangibleCwip + intangibleDev;
    const totalOtherNonCurrentAssets =
      nonCurrentInvestments + deferredTax + longTermLoans + otherNonCurrentAssets;
    const totalCurrentAssets =
      currentInvestments +
      inventories +
      tradeReceivables +
      cashAndBankBalances +
      shortTermLoans +
      otherCurrentAssets;

    const givenAssetsTotal =
      totalNetFixedAssets + capitalWip + totalOtherNonCurrentAssets + totalCurrentAssets;

    const newStatement = {
      year: form.year,
      nature: 'STANDALONE',
      stated_on: form.year,
      filing_type: 'XBRL',
      filing_standard: 'Schedule III',
      bs: {
        assets: {
          tangible_assets: tangibleAssets,
          producing_properties: null,
          intangible_assets: intangibleAssets,
          preproducing_properties: null,
          tangible_assets_capital_work_in_progress: tangibleCwip,
          intangible_assets_under_development: intangibleDev,
          noncurrent_investments: nonCurrentInvestments,
          deferred_tax_assets_net: deferredTax,
          foreign_curr_monetary_item_trans_diff_asset_account: null,
          long_term_loans_and_advances: longTermLoans,
          other_noncurrent_assets: otherNonCurrentAssets,
          current_investments: currentInvestments,
          inventories: inventories,
          trade_receivables: tradeReceivables,
          cash_and_bank_balances: cashAndBankBalances,
          short_term_loans_and_advances: shortTermLoans,
          other_current_assets: otherCurrentAssets,
          given_assets_total: givenAssetsTotal
        },
        subTotals: {
          total_equity: 0,
          total_non_current_liabilities: 0,
          total_current_liabilities: 0,
          net_fixed_assets: totalNetFixedAssets,
          total_current_assets: totalCurrentAssets,
          capital_wip: capitalWip,
          total_debt: 0,
          total_other_non_current_assets: totalOtherNonCurrentAssets
        }
      }
    };

    onSubmit(newStatement);
    setForm(makeInitialForm());
    onClose();
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        zIndex: 9999
      }}
    >
      <div
        style={{
          width: 'min(900px, 100%)',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}
        >
          <h2 style={{ margin: 0 }}>Add Latest Year Financials</h2>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px' }}>Year</label>
            <input
              type="date"
              name="year"
              value={form.year}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px' }}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '12px'
            }}
          >
            {assetFields.map((field) => (
              <div key={field.key}>
                <label style={{ display: 'block', marginBottom: '6px' }}>{field.label}</label>
                <input
                  type="number"
                  name={field.key}
                  value={form[field.key]}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '20px'
            }}
          >
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Add Year</button>
          </div>
        </form>
      </div>
    </div>
  );
}