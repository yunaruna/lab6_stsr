import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useNavigate } from 'react-router-dom';

export default function Mainpage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom fontWeight="bold">
          Добро пожаловать в FILMBASE
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Персональная коллекция фильмов, оценки, друзья и афиша совместных кинопоказов.
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4 }}>
          <Button variant="contained" size="large" onClick={() => navigate('/allfilms')}>
            Каталог фильмов
          </Button>
          <Button variant="contained" color="secondary" size="large" onClick={() => navigate('/events')}>
            Мероприятия и кинозалы
          </Button>
          <Button variant="outlined" size="large" onClick={() => navigate('/signin')}>
            Войти
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
