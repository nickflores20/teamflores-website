// Nick's Henderson office: the address, the hours, buttons (Call, Get directions, Copy address, Save Nick's contact) and a map that loads only when
// the visitor asks for it. Before that click there is no request to any map service: the poster is drawn in code. Facts come from
// src/config/office.js; anything unconfirmed carries a note (dev only). Other businesses in the building are never named, and the building is not
// described.
import { useEffect, useRef, useState } from 'react';
import { Pending } from './Noir';
import { Icon } from './icons';
import { OFFICER, COMPANY } from '../config/site';
import { OFFICE, officeAddress, MAP_LINKS, OSM_EMBED } from '../config/office';

function vcard() {
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `N:Flores;Nick;;;`, `FN:${OFFICER.name}`,
    `ORG:${COMPANY.name}`, `TITLE:${OFFICER.title}`,
    `TEL;TYPE=WORK,VOICE:${OFFICER.phoneE164}`,
    `EMAIL;TYPE=WORK:${OFFICER.email}`,
    `NOTE:NMLS ${OFFICER.nmls}`,
    'END:VCARD',
  ];
  return lines.join('\r\n');
}

export function saveContact() {
  const blob = new Blob([vcard()], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nick-flores.vcf';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CopyAddress() {
  const [done, setDone] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => {
    const text = officeAddress();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* nothing more to try */ }
      ta.remove();
    }
    setDone(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setDone(false), 2000);
  };
  return (
    <button type="button" className="n-btn n-btn--outline n-office__btn" onClick={copy}>
      <Icon name="file" size="sm" /><span aria-live="polite">{done ? 'Copied' : 'Copy address'}</span>
    </button>
  );
}

function OfficeMap() {
  const [on, setOn] = useState(false);
  return (
    <div className="n-office__map">
      {on ? (
        <iframe title={`Map of ${officeAddress()}`} src={OSM_EMBED} loading="lazy" referrerPolicy="no-referrer" />
      ) : (
        <button type="button" className="n-office__poster" onClick={() => setOn(true)} aria-label="Show the map. It loads from OpenStreetMap.">
          <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
            <rect width="320" height="200" fill="#F1EFEB" />
            <path d="M-10 70 L330 52 M-10 140 L330 156 M88 -10 L104 210 M214 -10 L198 210" stroke="#FFFFFF" strokeWidth="14" fill="none" />
            <path d="M-10 70 L330 52 M-10 140 L330 156 M88 -10 L104 210 M214 -10 L198 210" stroke="#DAD7D0" strokeWidth="1.5" fill="none" />
            <circle cx="160" cy="96" r="30" fill="#1E771E" opacity="0.12" />
            <path d="M160 116 C 160 116, 142 96, 142 84 A 18 18 0 1 1 178 84 C 178 96, 160 116, 160 116 Z" fill="#1E771E" />
            <circle cx="160" cy="84" r="6.5" fill="#FAC03B" />
          </svg>
          <span className="n-office__load">Show the map</span>
        </button>
      )}
      <p className="n-office__maplinks">
        <a className="n-link" href={MAP_LINKS.googleOpen} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        {on && <span> Map data from OpenStreetMap contributors.</span>}
      </p>
    </div>
  );
}

export default function OfficeCard({ heading = 'Nick\'s office in Henderson', level = 'h2' }) {
  const H = level;
  if (!OFFICE.hasAddress) return null;
  return (
    <section className="n-office" aria-label={heading}>
      <div className="n-office__info">
        <H className="n-office__h">{heading}</H>
        <div className="n-office__who">
          <picture>
            <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
            <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
            <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="120" height="151" loading="lazy" decoding="async" />
          </picture>
          <div>
            <p className="n-office__n">{OFFICER.name}</p>
            <p className="n-office__m">{OFFICER.title}<br />NMLS #{OFFICER.nmls}</p>
          </div>
        </div>
        <address className="n-office__addr">
          {OFFICE.street}, {OFFICE.suite}{OFFICE.officeNumber && <>, Office {OFFICE.officeNumber} <Pending>{OFFICE.officeNumberVerify}</Pending></>}<br />
          {OFFICE.city}, {OFFICE.region} {OFFICE.zip}
        </address>
        <p className="n-office__line">{OFFICE.crossStreets}</p>
        <p className="n-office__line"><Icon name="clock" size="sm" /> {OFFICE.hours} <Pending>{OFFICE.hoursVerify}</Pending></p>
        <p className="n-office__line"><Icon name="phone" size="sm" /> <a className="n-link" href={OFFICE.phoneHref}>{OFFICE.phoneDisplay}</a></p>
        {OFFICE.parking ? <p className="n-office__line">Parking: {OFFICE.parking}</p> : <Pending>{OFFICE.parkingVerify}</Pending>}
        {OFFICE.byAppointment ? <p className="n-office__line">Visits are by appointment. Call first.</p> : <Pending>{OFFICE.byAppointmentVerify}</Pending>}
        <div className="n-office__btns">
          <a className="n-btn n-btn--primary n-office__btn" href={OFFICE.phoneHref}><Icon name="phone" size="sm" />Call</a>
          <a className="n-btn n-btn--outline n-office__btn" href={MAP_LINKS.googleDirections} target="_blank" rel="noopener noreferrer"><Icon name="pin" size="sm" />Directions (Google Maps)</a>
          <a className="n-btn n-btn--outline n-office__btn" href={MAP_LINKS.appleDirections} target="_blank" rel="noopener noreferrer"><Icon name="pin" size="sm" />Directions (Apple Maps)</a>
          <CopyAddress />
          <button type="button" className="n-btn n-btn--outline n-office__btn" onClick={saveContact}><Icon name="user" size="sm" />Save Nick&apos;s contact</button>
        </div>
      </div>
      <OfficeMap />
    </section>
  );
}
