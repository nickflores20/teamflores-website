// Icons: Lucide only (ISC license), one set, one stroke width (1.75), three sizes (sm 16, md 20, lg 24).
// Named imports, so only the icons listed here reach the bundle. They are drawn once in a hidden inline SVG sprite (<IconSprite />, placed
// by <Page>) and used with <Icon name="phone" />. Icons are decorative (aria-hidden) and take the text color. No icon fonts.
import { createElement } from 'react';
import {
  Phone, Mail, MapPin, Clock, House, RefreshCw, Wallet, Calculator, ShieldCheck, Building2, FileText, Landmark, SlidersHorizontal,
  Target, Settings2, Receipt, MessageSquareText, User, CalendarClock, Users, ClipboardList, HandCoins, BookOpen, Key, Pause, Play,
  Hammer, ArrowRightLeft, Server, Zap, Hotel, Layers, Handshake, Check, ArrowRight,
} from 'lucide';

const NODES = {
  phone: Phone, mail: Mail, pin: MapPin, clock: Clock, house: House, refresh: RefreshCw, wallet: Wallet, calculator: Calculator,
  shield: ShieldCheck, building: Building2, file: FileText, landmark: Landmark, sliders: SlidersHorizontal, target: Target, gear: Settings2,
  receipt: Receipt, quote: MessageSquareText, user: User, calendar: CalendarClock, users: Users, list: ClipboardList, coins: HandCoins,
  book: BookOpen, key: Key, pause: Pause, play: Play,
  // LeyLine Lending: what it finances
  hammer: Hammer, bridge: ArrowRightLeft, server: Server, zap: Zap, hotel: Hotel, layers: Layers, handshake: Handshake,
  // design reset: list ticks and the round arrow on cards
  check: Check, 'arrow-right': ArrowRight,
};

export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(NODES).map(([id, node]) => (
          <symbol key={id} id={`i-${id}`} viewBox="0 0 24 24">
            {node.map(([tag, attrs], i) => createElement(tag, { key: i, ...attrs }))}
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

export function Icon({ name, size = 'md', className = '' }) {
  return (
    <svg className={`n-i n-i--${size}${className ? ` ${className}` : ''}`} aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  );
}

// Which icon goes with which page link, for lists and menus.
export const PAGE_ICON = {
  '/first-time-buyer': 'house', '/buy-a-home': 'house', '/down-payment-help': 'coins', '/states/nevada/henderson': 'pin',
  '/states/nevada/las-vegas': 'pin', '/states/nevada/summerlin': 'pin', '/states/nevada/southern-highlands': 'pin',
  '/refinance': 'refresh', '/rate-and-term-refinance': 'sliders', '/va-refinance': 'shield', '/cash-out-refinance': 'wallet',
  '/fha-loans': 'building', '/va-loans': 'shield', '/conventional-loans': 'file', '/jumbo-loans': 'landmark',
  '/mortgage-calculator': 'calculator', '/reviews': 'quote', '/about': 'user', '/contact': 'phone', '/get-started': 'list', '/learn': 'book', '/loans': 'file', '/tools': 'sliders', '/tools/document-checklist': 'list', '/tools/which-loan': 'target',
  '/where-we-lend': 'pin', '/disclosures-and-licenses': 'file', '/privacy': 'file', '/terms': 'file', '/accessibility': 'users',
  '/jumbo': 'landmark',
};
