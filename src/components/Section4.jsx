import React from 'react'

const stats = [
  { value: '4.5/5', label: 'Customer Rating' },
  { value: '5000+', label: 'Happy Customers' },
  { value: '100%', label: 'Fresh Sourced' },
]

function Section4() {
  return (
    <div className='sec4main'>
      <style>{`
        .sec4main {
          width: 100%;
          background: rgb(3, 148, 226);
          display: grid;
          grid-template-columns: 1fr 0.5px 1fr;
          align-items: center;
          padding: 3rem 5%;
          box-sizing: border-box;
          min-height: 220px;
          gap: 0;
        }

        .sec4-text {
          padding-right: 3rem;
        }

        .sec4-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
          margin-bottom: 1rem;
        }

        .sec4-eyebrow span {
          display: inline-block;
          width: 24px;
          height: 1px;
          background: rgba(255, 255, 255, 0.4);
        }

        .sec4-heading {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 700;
          color: #fff;
          margin: 0 0 1rem;
          line-height: 1.15;
          letter-spacing: -0.3px;
        }

        .sec4-body {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
          max-width: 380px;
        }

        .sec4-divider {
          width: 0.5px;
          height: 200px;
          background: rgba(255, 255, 255, 0.12);
          align-self: center;
          justify-self: center;
        }

        .sec4-stats {
          padding-left: 3rem;
          display: flex;
          flex-direction: column;
        }

        .sec4-stat {
          padding: 1.5rem 0;
        }

        .sec4-stat + .sec4-stat {
          border-top: 0.5px solid rgba(255, 255, 255, 0.12);
        }

        .sec4-stat-value {
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 700;
          color: #fff;
          line-height: 1;
          margin-bottom: 6px;
        }

        .sec4-stat-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
        }

        @media (max-width: 820px) {
          .sec4main {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            gap: 2rem;
          }
          .sec4-text {
            padding-right: 0;
          }
          .sec4-body {
            max-width: 100%;
          }
          .sec4-divider {
            width: 80px;
            height: 0.5px;
            background: rgba(255, 255, 255, 0.12);
            justify-self: start;
          }
          .sec4-stats {
            padding-left: 0;
            flex-direction: row;
            justify-content: flex-start;
            gap: 0;
          }
          .sec4-stat {
            flex: 1;
            padding: 0;
          }
          .sec4-stat + .sec4-stat {
            border-top: none;
            border-left: 0.5px solid rgba(255, 255, 255, 0.12);
            padding-left: 1.5rem;
            margin-left: 1.5rem;
          }
        }

        @media (max-width: 600px) {
          .sec4main {
            padding: 2.5rem 5%;
          }
          .sec4-stats {
            flex-direction: column;
            gap: 0;
          }
          .sec4-stat {
            padding: 1.2rem 0;
          }
          .sec4-stat + .sec4-stat {
            border-left: none;
            padding-left: 0;
            margin-left: 0;
            border-top: 0.5px solid rgba(255, 255, 255, 0.12);
          }
        }
      `}</style>

      <div className='sec4-text'>
        <div className='sec4-eyebrow'>
          <span />
          Our Promise
        </div>
        <h2 className='sec4-heading'>
          From careful sourcing<br />to expert preparation.
        </h2>
        <p className='sec4-body'>
          Every cut of mutton and every piece of seafood we offer
          reflects our commitment to freshness and quality —
          transforming everyday meals into unforgettable feasts.
        </p>
      </div>

      <div className='sec4-divider' aria-hidden='true' />

      <div className='sec4-stats'>
        {stats.map(({ value, label }) => (
          <div className='sec4-stat' key={label}>
            <div className='sec4-stat-value'>{value}</div>
            <div className='sec4-stat-label'>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Section4