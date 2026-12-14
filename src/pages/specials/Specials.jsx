import React from 'react';
import { Box, Button, Container, Paper, Stack, Title } from '@mantine/core';
import { IconPhone } from '@tabler/icons-react';
import HolidayOffers from '../../components/HolidayOffers';
import { salonInfo, specialsContent } from '../../siteData';

const Specials = () => (
  <Box
    className="page-shell"
    style={{
      backgroundImage: `url(${specialsContent.image})`,
      backgroundAttachment: 'fixed',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
    }}
  >
    <Container size="md" py={{ base: 'lg', sm: '3rem' }}>
      <Paper className="gold-panel" radius="xl" p={{ base: 'md', sm: 'xl' }}>
        <Stack gap="xl">
          <Title order={1} ta="center">{specialsContent.title}</Title>
          <HolidayOffers />
          <Button
            component="a"
            href={salonInfo.phoneHref}
            mx="auto"
            color="gold.3"
            c="black"
            radius="xl"
            size="md"
            leftSection={<IconPhone size={18} />}
          >
            Call {salonInfo.phoneDisplay}
          </Button>
        </Stack>
      </Paper>
    </Container>
  </Box>
);

export default Specials;
