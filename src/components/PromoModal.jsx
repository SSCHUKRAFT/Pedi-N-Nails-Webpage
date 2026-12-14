import React from 'react';
import { Button, Modal } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { specialsContent } from '../siteData';
import HolidayOffers from './HolidayOffers';

const PromoModal = ({ opened, onClose }) => (
  <Modal
    opened={opened}
    onClose={onClose}
    title={specialsContent.title}
    closeButtonProps={{ 'aria-label': 'Close specials', size: 'lg' }}
    centered
    size="clamp(44rem, 94dvh, 54rem)"
    xOffset="0.75rem"
    yOffset="3dvh"
    radius="xl"
    overlayProps={{ backgroundOpacity: 0.72, blur: 5 }}
    styles={{
      content: {
        background: '#171510',
        color: '#f7f1e3',
        border: '1px solid rgba(239, 207, 127, 0.25)',
        boxShadow: '0 24px 70px rgba(0, 0, 0, 0.48)',
      },
      header: { background: '#171510' },
      title: { fontFamily: 'Georgia, serif', fontSize: '1.6rem', fontWeight: 600 },
      close: { color: '#efcf7f' },
    }}
  >
    <HolidayOffers compact />
    <Button
      component={Link}
      to="/specials"
      fullWidth
      mt="lg"
      size="md"
      color="gold.3"
      c="black"
      radius="xl"
      rightSection={<IconArrowRight size={18} />}
    >
      View offer details
    </Button>
  </Modal>
);

export default PromoModal;
