import React from 'react';
import { Button, Image, Modal, Stack, Text, Title } from '@mantine/core';
import promoPoster from '../assets/Minty_Pedicure_Poster_60.png';

const PromoModal = ({ opened, onClose }) => (
  <Modal
    opened={opened}
    onClose={onClose}
    centered
    size="auto"
    withCloseButton
    padding={0}
    radius="xl"
    overlayProps={{ backgroundOpacity: 0.72, blur: 5 }}
    styles={{
      content: {
        background:
          'linear-gradient(145deg, rgba(255, 215, 128, 0.1), rgba(255, 255, 255, 0.03)), rgba(13, 13, 13, 0.98)',
        border: '1px solid rgba(239, 207, 127, 0.2)',
        boxShadow: '0 24px 70px rgba(0, 0, 0, 0.48)',
        maxWidth: 'min(90vw, 620px)',
      },
      header: {
        background: 'transparent',
        padding: '0.35rem 0.35rem 0 0.35rem',
        minHeight: 0,
      },
      body: {
        padding: '0.1rem 0.85rem 0.85rem',
      },
      close: {
        color: '#efcf7f',
      },
    }}
  >
    <Stack gap="md">
      <Stack gap={6} px="xs">
        <Text tt="uppercase" fw={700} c="gold.3" style={{ letterSpacing: '0.18em' }}>
          Limited-time special
        </Text>
        <Title order={2}>Minty Pedicure Promotion</Title>
      </Stack>

      <Image
        src={promoPoster}
        alt="Minty Pedicure promotional poster for Pedi N. Nails"
        radius="lg"
        fit="contain"
        mah="62vh"
      />

      <Button color="gold" radius="xl" onClick={onClose}>
        Close
      </Button>
    </Stack>
  </Modal>
);

export default PromoModal;
