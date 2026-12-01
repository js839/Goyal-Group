// Ports of pages/stock_model, stock_variant, stock_variant_color — spec core_dashboard.md §12.
import { ChevronRight, Package, RefreshCw } from 'lucide-react';
import { GetFreeStockCall } from '../../api/apiCalls';
import { getJsonField } from '../../api/apiManager';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { Card, Empty, Page, SkeletonList, TopBar } from '../../components/ui';
import { vd } from './coreLogic';

function StockScreen({ title, header, args, deps, itemKey, onItem }) {
  const s = useAppState();
  const { body, loading, reload } = useApi(
    () => GetFreeStockCall.call({ userEmailId: s.EmailID, userRole: s.Role, brand: s.brand, ...args }),
    [s.EmailID, s.Role, s.brand, ...deps],
  );
  const rows = jf(body, '$.data.data', true) || [];
  const total = vd(jf(body, '$.data.total_free_stock'), '0');
  return (
    <>
      <TopBar title={title} back right={<button className="icon-btn" onClick={reload} aria-label="Refresh"><RefreshCw size={17} /></button>} />
      <Page>
        <section className="hero" style={{ padding: 20 }}>
          <div className="row between" style={{ position: 'relative', zIndex: 1 }}>
            <div><div className="eyebrow">{header}</div><h2 className="num" style={{ margin: '4px 0 0' }}>{total}</h2></div>
            <div className="work-ico"><Package size={26} /></div>
          </div>
        </section>
        <div className="stack mt16">
          {loading && !body ? <SkeletonList n={5} /> : rows.length === 0 ? <Empty title="No stock" /> : rows.map((r, i) => (
            <Card key={i} hover={!!onItem} className="loc-row" onClick={onItem ? () => onItem(r) : undefined}>
              <div className="loc-ico"><Package size={18} /></div>
              <div className="sb grow ellipsis" style={{ flex: 1 }}>{vd(getJsonField(r, `$.${itemKey}`), '-')}</div>
              <div className="b num" style={{ fontSize: 18 }}>{vd(getJsonField(r, '$.total'), '0')}</div>
              {onItem && <ChevronRight size={18} className="muted" />}
            </Card>
          ))}
        </div>
      </Page>
    </>
  );
}

export function StockModel() {
  const go = useNav();
  return (
    <StockScreen title="Model Wise Stock Count" header="Total Stock :" args={{}} deps={[]} itemKey="model"
      onItem={(r) => go('/stockVariant', { model: getJsonField(r, '$.model'), variant: getJsonField(r, '$.variant') })} />
  );
}

export function StockVariant() {
  const p = useParams2();
  const go = useNav();
  const model = p.str('model');
  return (
    <StockScreen title="Variant Wise Stock Count" header={`${model ?? ''} · Total Stock : `} args={{ model }} deps={[model]} itemKey="variant"
      onItem={(r) => go('/stockVariantColor', { model, variant: getJsonField(r, '$.variant') })} />
  );
}

export function StockVariantColor() {
  const p = useParams2();
  const model = p.str('model');
  const variant = p.str('variant');
  return (
    <StockScreen title="Color Wise Stock Count" header={`${variant ?? ''} Stock : `} args={{ model, variant }} deps={[model, variant]} itemKey="color" />
  );
}
