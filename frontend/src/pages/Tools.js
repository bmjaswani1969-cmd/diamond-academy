import React from 'react';
import { Helmet } from 'react-helmet-async';

const C = { navy: '#1B2B4B', coral: '#E8835A', light: '#EAF0F8' };

export default function Tools() {
  return (
    <>
      <Helmet>
        <title>Tools &amp; Supplies | American Diamonds Academy</title>
      </Helmet>

      <div className="page-hero">
        <div className="container">
          <h1>Tools &amp; Supplies</h1>
          <p>Grading loupes, gauges, and equipment to practice what you learn</p>
        </div>
      </div>

      <section className="section" style={{ background: C.light }}>
        <div className="container">
          <div
            style={{
              textAlign: 'center',
              padding: '64px 24px',
              background: 'white',
              borderRadius: '12px',
              maxWidth: '720px',
              margin: '0 auto',
              boxShadow: '0 4px 16px rgba(27, 43, 75, 0.06)',
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '28px',
                color: C.navy,
                margin: '0 0 12px',
              }}
            >
              Shop Tools &amp; Supplies at Angel Diamond Inc.
            </h2>
            <p
              style={{
                color: '#6b7280',
                fontSize: '16px',
                lineHeight: 1.6,
                margin: '0 0 28px',
              }}
            >
              Browse our curated selection of gemology tools, diamonds, and fine
              jewelry directly through our parent store, Angel Diamond Inc.
            </p>
            <a
              href="https://angeldiamondinc.jewelershowcase.com/browse/tools-and-supplies/gemological-tools/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                background: C.coral,
                color: 'white',
                padding: '14px 32px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '15px',
              }}
            >
              Visit Angel Diamond Inc.
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
