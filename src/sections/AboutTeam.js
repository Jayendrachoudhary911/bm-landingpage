import React from 'react';
import {
  Box,
  Container,
  Typography,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';

const AboutSectionTeam = () => {
  const theme = useTheme();

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h4"
            fontWeight={700}
            align="center"
            sx={{
              mb: 3,
              color: '#000',
            }}
          >
            About Us
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            align="center"
            sx={{ maxWidth: 720, mx: 'auto', fontSize: '1.05rem', mb: 6 }}
          >
            We are a passionate team of developers and travelers, building BunkMate to make
            group trips fun, collaborative, and stress-free. Our mission is to bring people
            together and simplify planning so that all you need to focus on is enjoying the journey.
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AboutSectionTeam;
