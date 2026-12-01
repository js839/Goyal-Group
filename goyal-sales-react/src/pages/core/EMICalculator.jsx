// Port of pages/e_m_i_calculator — spec core_dashboard.md §13 (with the listed bug fixes).
import { useState } from 'react';
import { Calculator, Car, IndianRupee, RotateCcw } from 'lucide-react';
import { FuelListCall, ModelListCall, PriceListCall, VariantListCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { jf, useApi } from '../../lib/hooks';
import { calculateEMI, calculateLoanSummary, setExShowrRoom } from '../../lib/functions';
import { Button, Card, Field, Input, Page, Select, TopBar, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { vd } from './coreLogic';

const inrFmt = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const num = (v) => { const t = String(v ?? '').trim(); return t !== '' && Number.isFinite(Number(t)) ? Number(t) : null; };

export default function EMICalculator() {
  const s = useAppState();
  const toast = useToast();
  const [fuelValue, setFuel] = useState(null);
  const [modelValue, setModel] = useState(null);
  const [variantValue, setVariant] = useState(null);
  const [loan, setLoan] = useState('');
  const [interest, setInterest] = useState('');
  const [tenure, setTenure] = useState('');
  const [emiresult, setEmi] = useState(null);
  const [loansummary, setSummary] = useState(null);

  const fuels = useApi(() => FuelListCall.call({ brand: s.brand }), [s.brand]);
  const models = useApi(() => ModelListCall.call({ fuel: fuelValue, brand: s.brand }), [fuelValue, s.brand]);
  const variants = useApi(() => VariantListCall.call({ fuel: fuelValue, model: modelValue, brand: s.brand }), [fuelValue, modelValue, s.brand]);
  // BUG FIX: original omitted brand (→ 'Hyundai'); only fetch once a full selection exists.
  const price = useApi(() => PriceListCall.call({ fuel: fuelValue, model: modelValue, variant: variantValue, brand: s.brand }),
    [fuelValue, modelValue, variantValue, s.brand], { enabled: !!variantValue });
  const exShowroom = variantValue ? vd(setExShowrRoom(jf(price.body, '$.data.data', true)), '0') : '0';

  const calculate = () => {
    // BUG FIX: original used int.parse for all three (decimal interest rejected, silent abort).
    const P = num(loan); const R = num(interest); const T = num(tenure);
    if (P == null || R == null || T == null) { toast('Enter valid loan amount, interest rate and tenure', 'error'); return; }
    const emi = calculateEMI(P, R, Math.trunc(T)) ?? 0.0;
    setEmi(emi);
    setSummary(calculateLoanSummary(P, emi, Math.trunc(T)));
  };
  const reset = () => {
    setFuel(null); setModel(null); setVariant(null);
    setInterest(''); setTenure(''); setLoan('');
    // BUG FIX: original left the previous EMI / summary on screen after Reset.
    setEmi(null); setSummary(null);
  };

  // BUG FIX: changing an upstream dropdown now clears the dependent selections.
  const onFuel = (v) => { setFuel(v || null); setModel(null); setVariant(null); };
  const onModel = (v) => { setModel(v || null); setVariant(null); };

  const sm = loansummary || {};
  const principalPct = Number(sm.principalPercent ?? 0); // BUG FIX: original read "principalPercent " (trailing space) → always 0
  const interestPct = Number(sm.interestPercent ?? 0);

  return (
    <>
      <TopBar title="EMI Calculator" back right={<BrandLogo />} />
      <Page>
        <div className="emi-layout">
          <div className="stack">
            <Card className="form-sec">
              <h4><Car size={15} /> Model Details</h4>
              <div className="grid md-g3">
                <Field label="Fuel Type"><Select placeholder="Select..." options={FuelListCall.fuel(fuels.body) || []} value={fuelValue ?? ''} onChange={(e) => onFuel(e.target.value)} /></Field>
                <Field label="Model Name"><Select placeholder="Select..." options={ModelListCall.models(models.body) || []} value={modelValue ?? ''} onChange={(e) => onModel(e.target.value)} /></Field>
                <Field label="Variant"><Select placeholder="Select..." options={VariantListCall.variants(variants.body) || []} value={variantValue ?? ''} onChange={(e) => setVariant(e.target.value || null)} /></Field>
              </div>
              <div className="exs mt16"><span className="muted small">Ex Showroom</span><b className="num">{inrFmt(Number(exShowroom) || 0)}</b></div>
            </Card>

            <Card className="form-sec">
              <h4><IndianRupee size={15} /> Loan Details</h4>
              <div className="grid md-g3">
                <Field label="Loan Amount (₹)"><Input inputMode="decimal" placeholder="Enter Loan Amount" value={loan} onChange={(e) => setLoan(e.target.value)} /></Field>
                <Field label="Interest Rate (% per annum)"><Input inputMode="decimal" placeholder="Enter interest rate" value={interest} onChange={(e) => setInterest(e.target.value)} /></Field>
                <Field label="Loan Tenure (Years)"><Input inputMode="numeric" placeholder="Enter tenure in years" value={tenure} onChange={(e) => setTenure(e.target.value)} /></Field>
              </div>
              <div className="row mt16" style={{ gap: 10 }}>
                <Button icon={Calculator} onClick={calculate} style={{ flex: 1 }}>Calculate EMI</Button>
                <Button variant="ghost" icon={RotateCcw} onClick={reset}>Reset</Button>
              </div>
            </Card>
          </div>

          <div className="stack">
            <section className="hero">
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="eyebrow">Monthly EMI</div>
                <h2 className="num" style={{ fontSize: 34 }}>{emiresult == null ? '₹0' : inrFmt(emiresult)}</h2>
                <div className="emi-split mt16">
                  <div style={{ flex: principalPct || 1 }} className="p" />
                  <div style={{ flex: interestPct || (principalPct ? 0 : 1) }} className="i" />
                </div>
                <div className="row between mt8 small" style={{ color: '#B9D3D8' }}>
                  <span>Principal {principalPct}% · {inrFmt(num(loan) ?? 0)}</span>
                  <span>Interest {interestPct}% · {inrFmt(sm.totalInterest ?? 0)}</span>
                </div>
              </div>
            </section>
            <Card pad>
              <h4 className="panel-h" style={{ marginTop: 0 }}>Loan Summary</h4>
              <dl className="kv">
                <div><dt>Principal Amount</dt><dd className="num">{inrFmt(num(loan) ?? 0)}</dd></div>
                <div><dt>Total Interest</dt><dd className="num">{inrFmt(sm.totalInterest ?? 0)}</dd></div>
                <div><dt>Total Amount Payable</dt><dd className="num">{inrFmt(sm.totalPayable ?? 0)}</dd></div>
                <div><dt>Total Tenure</dt><dd className="num">{vd(sm.totalMonths, '0')} months</dd></div>
              </dl>
            </Card>
          </div>
        </div>
      </Page>
    </>
  );
}
