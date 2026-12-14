import React from 'react';
import { Text, Title } from '@mantine/core';
import { specialsContent } from '../siteData';
import './HolidayOffers.css';

const { pedicure, giftCards } = specialsContent;
const maxBonus = Math.max(...giftCards.tiers.map(({ pay, value }) => value - pay));

const Offer = ({ offer, children }) => (
  <article className="holiday-offer">
    <a
      className="holiday-poster"
      href={offer.poster}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open full-size ${offer.title} flyer in a new tab`}
    >
      <img src={offer.poster} width={offer.width} height={offer.height} alt="" />
    </a>
    <div>
      <Title order={2} fz={{ base: '1.2rem', sm: '1.4rem' }}>{offer.title}</Title>
      {children}
    </div>
  </article>
);

const HolidayOffers = ({ compact = false }) => (
  <div className={`holiday-offers${compact ? ' holiday-offers-compact' : ''}`}>
    <Offer offer={pedicure}>
      <Text className="holiday-price">
        ${pedicure.price} <span>was <s>${pedicure.originalPrice}</s></span>
      </Text>
      {!compact && <Text size="lg" mt="sm">{pedicure.description}</Text>}
    </Offer>
    <Offer offer={giftCards}>
      <Text className="holiday-price">Up to ${maxBonus} extra</Text>
      {!compact && (
        <table className="holiday-tiers" aria-label="Holiday gift card values">
          <thead>
            <tr><th scope="col">You pay</th><th scope="col">Card value</th></tr>
          </thead>
          <tbody>
            {giftCards.tiers.map(({ pay, value }) => (
              <tr key={pay}><td>${pay}</td><td>${value}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </Offer>
  </div>
);

export default HolidayOffers;
