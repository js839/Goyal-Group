// Port of pages/leads + extra/my_leads — same API calls & args, new design.
import { useState } from 'react';
import { ChevronDown, Filter as FilterIcon, MapPin, MessageCircle, Phone, Plus, CalendarDays, Car, Users } from 'lucide-react';
import { GetLeadsByLocationCall, HyundaiLeadsCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { filterFunction, locationData, locationDataCount, whatsAppURL } from '../../lib/functions';
import { jf, useApi, useNav, useParams2, useSessionCheck } from '../../lib/hooks';
import { Avatar, Badge, Button, Card, Empty, Page, SearchBox, SkeletonList, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';

export function LeadCard({ name, leadNo, date, model, nature, mobile, onOpen, onModel }) {
  return (
    <Card hover className="list-item" onClick={onOpen}>
      <Avatar name={name} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="row between">
          <div className="b ellipsis">{name || '##'}</div>
          {nature && <Badge dot>{nature}</Badge>}
        </div>
        <div className="meta">
          <span className="sb" style={{ color: 'var(--brand-700)' }}>#{leadNo}</span>
          <span><CalendarDays size={13} />{date}</span>
          {model && <span onClick={(e) => { if (onModel) { e.stopPropagation(); onModel(); } }} style={{ cursor: onModel ? 'pointer' : undefined }}><Car size={13} />{model}</span>}
        </div>
      </div>
      <div className="row" style={{ gap: 6 }} onClick={(e) => e.stopPropagation()}>
        <a className="icon-btn" href={`tel:${mobile}`} aria-label="Call"><Phone size={16} /></a>
        <a className="icon-btn" href={whatsAppURL(mobile)} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ color: '#128C7E' }}><MessageCircle size={16} /></a>
      </div>
    </Card>
  );
}

/** /leads — grouped by location (GetLeadsByLocationCall). */
export default function Leads() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const leadtype = p.str('leadtype');
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState({});

  useSessionCheck();
  // fixed: original built psfilters but never sent them
  const psfilters = p.bool('hasfilter') === true
    ? filterFunction('', p.date('startdt'), p.date('enddt'), '', p.str('model'), '', p.str('bookingno'), p.str('status'), p.str('bkstatus'), '')
    : null;

  const { body, loading } = useApi(() => GetLeadsByLocationCall.call({
    leadType: leadtype, brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID, search: q,
    filterJson: psfilters ? JSON.parse(psfilters) : undefined,
  }), [leadtype, q, psfilters]);

  const locations = jf(body, '$.data.location', true) || [];
  const data = jf(body, '$.data.data', true) || [];
  const total = locations.reduce((a, l) => a + (locationDataCount(data, l) || 0), 0);

  return (
    <>
      <TopBar back title={`${leadtype ?? 'Active'} Leads`} sub="Manage and track your sales opportunities" right={<BrandLogo />} />
      <Page>
        <div className="row">
          <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search leads..." />
          <Button icon={Plus} onClick={() => go('/addNewLeads')}>New</Button>
        </div>
        <div className="row mt16 small muted"><Users size={14} /> {total} leads across {locations.length} locations</div>
        <div className="stack mt12">
          {loading ? <SkeletonList /> : locations.length === 0 ? <Empty title="No leads found" /> : locations.map((loc) => {
            const isOpen = !!open[loc];
            const items = isOpen ? locationData(data, loc) : [];
            return (
              <Card key={loc}>
                <div className="row between" style={{ padding: '14px 16px', cursor: 'pointer' }} onClick={() => setOpen((o) => ({ ...o, [loc]: !o[loc] }))}>
                  <div className="row"><div className="avatar" style={{ width: 36, height: 36, borderRadius: 11 }}><MapPin size={16} /></div><div className="b">{loc}</div></div>
                  <div className="row"><Badge tone="brand">{locationDataCount(data, loc) ?? '0'}</Badge><ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '.2s' }} /></div>
                </div>
                {isOpen && (
                  <div className="stack" style={{ padding: '0 12px 12px' }}>
                    {items.map((it, i) => (
                      <LeadCard key={i} name={it.Customer_Name} leadNo={it.Lead_No} date={it.Entry_Date} model={it.Model} mobile={it.Customer_Mobile_No}
                        onOpen={() => go('/leadDetail', { leadid: it.id })} onModel={() => go('/bookingDetail', { bookingid: it.b_id })} />
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Page>
    </>
  );
}

/** /myLeads — HyundaiLeadsCall with filters. */
export function MyLeads() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const pending = p.bool('pending');
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const psfilters = p.bool('hasfilters') === true
    ? filterFunction(p.str('nature'), p.date('startdt'), p.date('enddt'), p.str('leadno'), p.str('model'), p.str('source'), '', '', '', p.str('status'))
    : undefined;
  useSessionCheck();
  const { body, loading } = useApi(() => HyundaiLeadsCall.call({
    userEmailId: s.EmailID, userRole: s.Role, filtersJson: psfilters, search: q, pending, brand: s.brand,
  }), [q, psfilters]);
  const list = HyundaiLeadsCall.leadsData(body) || [];
  return (
    <>
      <TopBar back title="My Leads" sub="Manage and track your sales opportunities" right={<BrandLogo />} />
      <Page>
        <div className="row">
          <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search leads..." />
          <button className="icon-btn" style={{ height: 46, width: 46 }} onClick={() => go('/filter', { filtertype: 'Lead', source: p.str('source'), model: p.str('model') })}><FilterIcon size={18} /></button>
          <Button icon={Plus} onClick={() => go('/addNewLeads')}>New</Button>
        </div>
        <div className="row between mt16">
          {pending === true && <><b>Pending Follow Up</b><a className="link" onClick={() => go('/myLeads', {}, { replace: true })}>View Live Leads</a></>}
          {pending === false && <b>Open Leads</b>}
        </div>
        <div className="stack mt12">
          {loading ? <SkeletonList /> : list.length === 0 ? <Empty title="No leads found" /> : list.map((it, i) => (
            <LeadCard key={i} name={it.l_customer_name} leadNo={it.l_no} date={it.l_entry_date} model={it.l_model} nature={it.l_nature}
              mobile={it.l_customer_mobile_no} onOpen={() => go('/leadDetail', { leadid: it.l_id })} />
          ))}
        </div>
      </Page>
    </>
  );
}
