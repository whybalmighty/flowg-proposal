import { useReveal } from '../hooks/useReveal';
import '../styles/brand.css';

const products = [
  { id: 1, name: "'DEATH METAL'\n199X HOODIE",   price: '₱2,899', tag: 'New Drop'   },
  { id: 2, name: "'DEATH METAL' TEE",             price: '₱1,499', tag: 'Bestseller' },
  { id: 3, name: 'FLOW G BOOTLEG SHIRT',          price: '₱999',   tag: 'Limited'    },
  { id: 4, name: '247 ALBUM SHIRT',               price: '₱1,499', tag: 'New Drop'   },
];

export default function Brand() {
  const ref = useReveal();

  return (
    <section className="brand" id="brand" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">

        <div className="brand-header reveal">
          <p className="label">Clothing</p>
          <h2 className="brand-title">BRAND<br />FOR 199X</h2>
          <p className="brand-subtitle">Flow G's official clothing line</p>
          <p className="brand-desc">
            Streetwear built from the ground up.<br />
            Hoodies, tees, and drops that move with the culture.
          </p>
          <a
            href="https://brandfor199x.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark"
          >
            Shop Now
          </a>
        </div>

        <div className="brand-grid">
          {products.map((product) => (
            <a
              key={product.id}
              href="https://brandfor199x.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="product-card reveal"
              style={{ textDecoration: 'none' }}
            >
              <div className="product-image">
                <span className="product-tag">{product.tag}</span>
              </div>
              <div className="product-info">
                <h4 className="product-name">{product.name.replace(/\n/g, ' ')}</h4>
                <p className="product-price">{product.price}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
