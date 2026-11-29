import React from 'react';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';

export default function Error() {
  const navigate = useNavigate();

  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status !== 'NULL') {
          window.location.replace('/allfilms');
        }
      })
      .catch(() => {});
  }, []);

  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>
        Страница не найдена
      </Typography>
      <Button variant="contained" onClick={() => navigate('/signup')} color="success" sx={{ mt: 2, mr: 2 }}>
        РЕГИСТРАЦИЯ
      </Button>
      <Button variant="outlined" onClick={() => navigate('/signin')} color="error" sx={{ mt: 2 }}>
        ВХОД
      </Button>
    </Box>
  );
}
