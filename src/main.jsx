import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Leaf, ShieldCheck, Microscope, HeartPulse, Pill, FlaskConical, Factory, BadgeCheck, Mail, Phone, MapPin, Search, ChevronRight, Download, Send, Beaker, Atom, FileText } from 'lucide-react';
import './style.css';

const APIs = [
  { name: 'Erdosteine', category: 'API', type: 'Active Pharmaceutical Ingredient' },
  { name: 'Etomidate', category: 'API', type: 'Active Pharmaceutical Ingredient' },
  { name: 'Doxofylline', category: 'API', type: 'Active Pharmaceutical Ingredient' },
  { name: 'Mesalamine', category: 'API', type: 'Active Pharmaceutical Ingredient' },
];
const INTERMEDIATES = [
  ['Ethyl 6-bromo-4-chloro-7-fluoroquinoline-3-carboxylate', '953803-84-4'],
  ['4-(2-Bromoethyl)-3,5-dimethyl-1H-pyrazole', '83467-28-1'],
  ['Ethyl 2-(4-mercapto-2-methylphenoxy)acetate', '343322-82-7'],
  ['Potassium (N-benzylsulfamoyl)amide', 'Not specified in source'],
  ['Isopropyl 8-amino-2,3-dimethylimidazo[1,2-a]pyridine-6-carboxylate', '403668-97-3'],
  ['1-(2-Chloro-4-methoxy-5-methylphenyl)-2-thiocyanatopropan-1-one', '1253695-28-1'],
  ['1-(1-Ethoxyethyl)-4-iodo-1H-pyrazole', '575452-22-1'],
  ['2-(Chloromethyl)-1H-benzo[d]imidazole', '4857-04-9'],
  ['6-Bromo-1,5-dimethylpyrimidine-2,4(1H,3H)-dione', '1609259-61-1'],
  ['4-Chloro-2-oxo-2H-chromene-3-carbaldehyde', '50329-91-4'],
  ['4-(3-Oxobutan-2-yl)benzaldehyde', '43153-07-7'],
  ['3-(4-(Bromomethyl)phenyl)butan-2-one', '111128-12-2'],
  ['2-Chloroquinoline-3-carbaldehyde', '73568-25-9'],
  ['2,5-Difluoro-4-nitroaniline', '1542-36-5'],
  ['2-Hydroxy-5-nitrobenzoic acid', '96-97-9'],
  ['Sodium S-((tetrahydrofuran-2-yl)methyl) sulfurothioate', '77339-73-2'],
  ['3-Methyl-4-oxo-2-phenyl-4H-chromene-8-carboxylic acid', '3468-01-7'],
  ['7-Hydroxyquinolin-2(1H)-one', '70500-72-0'],
  ['2-Bromo-5-tosyl-5H-pyrrolo[2,3-b]pyrazine', '1201186-54-0'],
].map(([name, cas]) => ({ name, cas, category: 'Intermediate', type: 'Pharmaceutical Intermediate' }));
const PRODUCTS = [...APIs, ...INTERMEDIATES];
const EMAIL = 'curevantalifescience@gmail.com';
const PHONES = ['+91 8200161223', '+91 7016252962'];
const PHONE = PHONES[1];
const ADDRESS = '40, Shaligram Greens 2, Rambhai Kaka Marg, Bakrol, Pin Code: 388315';
const LEADERSHIP = [
  { name: 'Dr Vijay Baldaniya', role: 'Managing Director' },
  { name: 'Dr J D Chudasama', role: 'Managing Director' },
  { name: 'Dr Deepak Chudasama', role: 'Head of R & D Department' },
];
const COMPANY_PRODUCTS = ['High-Purity APIs & Specialty Intermediates', 'Impurities & Reference Standards', 'Fine & Specialty Chemicals'];
const COMPANY_SERVICES = ['Custom Synthesis & Process Development', 'Contract Manufacturing & Tech Transfer', 'Analytical Support & Documentation (COA / Route of Synthesis)'];
// Public Web3Forms access key: set it in .env as VITE_WEB3FORMS_ACCESS_KEY.
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

function ProductArtwork({ index = 0, intermediate = false }) {
  return <div className={`product-artwork ${intermediate ? 'intermediate-art' : 'api-art'}`} aria-label="Illustrative pharmaceutical laboratory product image">
    <div className="art-grid"/><div className="art-molecule"><span/><span/><span/><i/><i/></div>
    <div className="art-vial"><div className="vial-cap"/><div className="vial-neck"/><div className="vial-body"><div className="vial-liquid"/><div className="vial-label"><b>{intermediate ? 'CHEM' : 'API'}</b><small>LAB SAMPLE</small></div></div></div>
    <div className="art-orbit-dot dot-a"/><div className="art-orbit-dot dot-b"/><span className="art-index">{String(index + 1).padStart(2, '0')}</span>
    <span className="art-caption">ILLUSTRATIVE IMAGE</span>
  </div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [formProduct, setFormProduct] = useState('');
  const [formState, setFormState] = useState('idle');
  const links = [['Home', '#home'], ['About Us', '#about'], ['Capabilities', '#capabilities'], ['Products', '#products'], ['Contact', '#contact']];
  const visibleProducts = useMemo(() => PRODUCTS.filter(p => (filter === 'All' || p.category === filter) && p.name.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const startEnquiry = (product = '') => { setFormProduct(product); setSelected(null); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); };
  async function handleSubmit(e) {
    e.preventDefault(); setFormState('sending');
    const form = e.currentTarget;
    if (!WEB3FORMS_ACCESS_KEY) { setFormState('setup'); return; }
    try {
      const data = new FormData(form);
      data.append('access_key', WEB3FORMS_ACCESS_KEY);
      data.append('subject', `Curevanta website enquiry - ${data.get('enquiry_type') || 'General'}`);
      data.append('from_name', 'Curevanta Lifescience Website');
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setFormState('success');
        form.reset();
        setFormProduct('');
      } else {
        console.error('Web3Forms submission failed:', result.message || result);
        setFormState('error');
      }
    } catch (error) {
      console.error('Web3Forms request error:', error);
      setFormState('error');
    }
  }
  return <>
    <header className="header"><a className="brand" href="#home" aria-label="Curevanta Lifescience home"><img className="brand-logo" src="/assets/curevanta-logo.webp" alt="Curevanta Lifescience Private Limited logo"/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact">Send Enquiry <ArrowUpRight size={16}/></a></nav>
    </header>
    <main>
      <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><span/> APIs & PHARMACEUTICAL INTERMEDIATES</div><h1>Science for a healthier <em>tomorrow.</em></h1><p className="hero-lead">Curevanta Lifescience Private Limited — a pharmaceutical and chemical business focused on APIs, pharmaceutical intermediates and related research and development activities.</p><div className="hero-actions"><a className="btn btn-primary" href="#products">Explore products <ArrowUpRight size={17}/></a><a className="btn btn-outline" href="#contact">Discuss a requirement</a></div><div className="hero-note"><ShieldCheck size={17}/> Product information based on the company-supplied catalogue.</div></div>
        <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="hero-flask"><FlaskConical size={95}/><span>CHEMISTRY<br/> & LIFESCIENCE</span></div><div className="float-card card-quality"><BadgeCheck/><span><b>Product portfolio</b><small>APIs & intermediates</small></span></div><div className="float-card card-science"><Atom/><span><b>Research focused</b><small>Science and chemistry</small></span></div></div><div className="hero-bottom"><span>01 — CUREVANTA LIFESCIENCE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="intro section" id="about"><div className="section-tag">01 / ABOUT CUREVANTA</div><div className="intro-grid"><h2>Building possibilities through <em>pharmaceutical science.</em></h2><div><p className="body-copy">Curevanta Lifescience Private Limited is presented as a pharmaceutical and chemical business dealing in Active Pharmaceutical Ingredients (APIs) and pharmaceutical intermediates.</p><p className="muted">This overview is based on the product catalogue and proposed main objects shared for the company. Company history, leadership, location and other corporate details can be added when confirmed.</p><a className="text-link" href="#capabilities">Explore our business scope <ArrowUpRight size={16}/></a></div></div>
        <div className="values-grid"><article><span className="value-icon"><FlaskConical/></span><h3>Pharmaceutical chemistry</h3><p>APIs, pharmaceutical intermediates and chemical compounds.</p></article><article><span className="value-icon"><Microscope/></span><h3>Research & development</h3><p>Research, custom synthesis and process development are included in the proposed business objects.</p></article><article><span className="value-icon"><ShieldCheck/></span><h3>Testing & analysis</h3><p>Analytical, testing and process optimisation activities are included in the proposed scope.</p></article></div>
      </section>
      <section className="capabilities section" id="capabilities"><div className="section-tag">02 / BUSINESS ACTIVITIES</div><div className="section-heading"><h2>Our proposed <em>business scope.</em></h2><p>Based on the main objects text provided for the proposed company. These are proposed activities, not confirmation that every service is currently operational.</p></div><div className="cap-grid"><article className="cap-card cap-feature"><div className="cap-symbol"><FlaskConical/></div><span>01 / PRODUCTS</span><h3>APIs & chemical intermediates</h3><p>Research, development, synthesis, processing, supply, distribution, import and export of APIs, bulk drugs, intermediates and specialty chemicals.</p><a href="#products">View listed products <ArrowUpRight size={16}/></a></article><article className="cap-card"><div className="cap-symbol"><Microscope/></div><span>02 / RESEARCH</span><h3>Research & process development</h3><p>Chemical and pharmaceutical R&D, custom synthesis, process chemistry development and process optimisation.</p></article><article className="cap-card"><div className="cap-symbol"><BadgeCheck/></div><span>03 / SERVICES</span><h3>Testing & contract services</h3><p>Analytical and testing services, contract research, contract manufacturing and third-party job-work manufacturing, as proposed.</p></article></div></section>
      <section className="products section" id="products"><div className="section-tag">03 / PRODUCT CATALOGUE</div><div className="section-heading"><h2>Explore our <em>product portfolio.</em></h2><p>Browse the products listed in the company-supplied catalogue. Select a product to view its details or send an enquiry.</p></div>
        <div className="product-toolbar"><div className="filter-tabs"><button className={filter==='All'?'active':''} onClick={()=>setFilter('All')}>All <span>23</span></button><button className={filter==='API'?'active':''} onClick={()=>setFilter('API')}>APIs <span>4</span></button><button className={filter==='Intermediate'?'active':''} onClick={()=>setFilter('Intermediate')}>Intermediates <span>19</span></button></div><label className="product-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..."/></label></div>
        <div className="product-grid">{visibleProducts.map((p,i)=><article className="product-card" key={p.name}><button className="product-card-click" onClick={()=>setSelected(p)} aria-label={`View ${p.name} details`}><ProductArtwork index={PRODUCTS.indexOf(p)} intermediate={p.category==='Intermediate'}/><div className="product-info"><span className="product-category">{p.category==='API'?'ACTIVE PHARMACEUTICAL INGREDIENT':'PHARMACEUTICAL INTERMEDIATE'}</span><h3>{p.name}</h3>{p.cas && <p className="cas-line">CAS No. <b>{p.cas}</b></p>}<span className="view-details">View details <ArrowUpRight size={15}/></span></div></button><button className="quick-enquiry" onClick={()=>startEnquiry(p.name)}>Enquire about this product <ChevronRight size={15}/></button></article>)}</div>
        {visibleProducts.length===0 && <div className="no-results">No products found. Try another search term.</div>}
        <div className="catalogue-note"><FileText size={18}/><span>Product names and CAS numbers are transcribed from the supplied catalogue. Product artwork is illustrative and not a photograph of the actual material.</span></div>
      </section>
      <section className="quality section" id="quality"><div className="quality-visual"><div className="quality-ring"><ShieldCheck size={76}/><span>SCIENCE<br/> & PRECISION</span></div><div className="quality-leaf"><Atom size={46}/></div></div><div className="quality-copy"><div className="section-tag">04 / OUR APPROACH</div><h2>Precision, process and <em>responsible science.</em></h2><p className="body-copy">The proposed company objects describe activities across pharmaceutical research, chemical synthesis, processing, testing, analysis and supply.</p><ul><li><ShieldCheck/> Focus on documented product information</li><li><Microscope/> Research, testing and analytical scope</li><li><HeartPulse/> Pharmaceutical and healthcare applications</li></ul><p className="muted">No certification, regulatory approval or manufacturing facility claim is made here because supporting documents have not yet been provided.</p></div></section>
      <section className="cta-band"><div><span>LET'S CONNECT</span><h2>Looking for a product or business discussion?</h2><p>Contact Curevanta Lifescience for product and business enquiries.</p></div><a className="btn btn-light" href="#contact">Send an enquiry <ArrowUpRight size={17}/></a></section>
      <section className="contact section" id="contact"><div className="section-tag">05 / CONTACT US</div><div className="contact-grid"><div><h2>Let's start a <em>conversation.</em></h2><p className="body-copy">For product, supply and business enquiries, contact Curevanta Lifescience Private Limited.</p><div className="contact-detail"><Mail/><div><small>EMAIL</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div><div className="contact-detail"><Phone/><div><small>PHONE NUMBERS</small>{PHONES.map(number=><a key={number} href={`tel:${number.replaceAll(' ','')}`}>{number}</a>)}</div></div><div className="contact-detail"><MapPin/><div><small>HEAD OFFICE</small><p>{ADDRESS}</p></div></div></div>
        <form className="contact-form" onSubmit={handleSubmit}><h3>Send a product enquiry</h3><p>Share your details and requirement. Required fields are marked *.</p><input type="hidden" name="company" value="Curevanta Lifescience Private Limited"/><input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{display:'none'}}/><div className="form-row"><label>Full name *<input required name="name" autoComplete="name" placeholder="Your full name"/></label><label>Email address *<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label></div><div className="form-row"><label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number"/></label><label>Enquiry type<select name="enquiry_type"><option>General enquiry</option><option>API product enquiry</option><option>Pharmaceutical intermediate enquiry</option><option>Business / supply enquiry</option><option>Research / custom synthesis enquiry</option></select></label></div><label>Location<input name="location" autoComplete="address-level2" placeholder="City, State, Country"/></label><label>Product of interest<input name="product" value={formProduct} onChange={e=>setFormProduct(e.target.value)} placeholder="Select a product or enter product name"/></label><label>Message *<textarea required name="message" rows="4" placeholder="Please describe your requirement."/></label><button className="btn btn-primary" type="submit" disabled={formState==='sending'}><Send size={16}/>{formState==='sending'?'Sending...':'Submit enquiry'} <ArrowUpRight size={17}/></button>{formState==='setup'&&<p className="form-warning">Email delivery is not activated yet. Add your Web3Forms access key to the project .env file, then restart the development server.</p>}{formState==='success'&&<p className="form-success" role="status">Thank you. Your enquiry has been submitted successfully.</p>}{formState==='error'&&<p className="form-warning" role="alert">Submission failed. Please try again or email us directly.</p>}<small className="form-note">Your enquiry will be emailed to the address verified when you created your Web3Forms access key.</small></form>
      </div></section>
    </main>
    <footer className="footer"><a className="brand brand-footer" href="#home"><img className="brand-logo" src="/assets/curevanta-logo.webp" alt="Curevanta Lifescience Private Limited logo"/></a><p>APIs & Pharmaceutical Intermediates</p><div className="footer-contact"><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{PHONES.map(number=><a key={number} href={`tel:${number.replaceAll(' ','')}`}>{number}</a>)}<span>{ADDRESS}</span></div><span>© {new Date().getFullYear()} Curevanta Lifescience Private Limited. All rights reserved.</span></footer>
    {selected && <div className="modal-backdrop" role="presentation" onClick={()=>setSelected(null)}><div className="product-modal" role="dialog" aria-modal="true" aria-label={`${selected.name} details`} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><ProductArtwork index={PRODUCTS.indexOf(selected)} intermediate={selected.category==='Intermediate'}/><div className="modal-content"><span className="product-category">{selected.category==='API'?'ACTIVE PHARMACEUTICAL INGREDIENT':'PHARMACEUTICAL INTERMEDIATE'}</span><h2>{selected.name}</h2><p>{selected.type}</p>{selected.cas && <div className="modal-cas"><b>CAS Number</b><span>{selected.cas}</span></div>}<p className="muted">For specifications, availability, documentation and commercial details, please contact the company.</p><button className="btn btn-primary" onClick={()=>startEnquiry(selected.name)}>Enquire about this product <ArrowUpRight size={16}/></button></div></div></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
