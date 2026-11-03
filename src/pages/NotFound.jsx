import { Link } from 'react-router-dom';
import { Container } from '../components/Section';

export default function NotFound() {
  return (
    <section className="hero-bg">
      <Container className="py-20 text-center">
        <h1 className="text-white">Page not found</h1>
        <p className="mt-4" style={{ color: '#E3EAF2' }}>That page may have moved. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn btn-gold">Home</Link>
          <Link to="/fha-loans" className="btn btn-ghost">FHA loans</Link>
          <Link to="/va-loans" className="btn btn-ghost">VA loans</Link>
          <Link to="/first-time-buyer" className="btn btn-ghost">First-time buyers</Link>
          <Link to="/mortgage-calculator" className="btn btn-ghost">Calculator</Link>
          <Link to="/contact" className="btn btn-ghost">Contact</Link>
        </div>
      </Container>
    </section>
  );
}
