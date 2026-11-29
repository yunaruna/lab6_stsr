import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { useNavigate } from 'react-router-dom';

export default function SignUp() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const login = data.get('login');
    const email = data.get('email');
    const password = data.get('password');

    if (!login || !email || !password) {
      alert('Заполните все поля!');
      return;
    }

    const response = await fetch('http://localhost:8080/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, email, password }),
    });
    const res = await response.text();
    if (res === 'ERRORLOGIN') {
      alert('Пользователь с таким логином уже существует');
    } else if (res === 'ERROREMAIL') {
      alert('Пользователь с такой почтой уже существует');
    } else {
      alert('Регистрация успешна!');
      navigate('/signin');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar sx={{ m: 1, bgcolor: 'success.main' }}>
          <PersonAddIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Регистрация
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1, width: '100%' }}>
          <TextField margin="normal" required fullWidth id="login" label="Логин" name="login" autoFocus />
          <TextField margin="normal" required fullWidth id="email" label="Email" name="email" type="email" />
          <TextField margin="normal" required fullWidth name="password" label="Пароль" type="password" id="password" />
          <Button type="submit" fullWidth variant="contained" color="success" sx={{ mt: 3, mb: 2 }}>
            ЗАРЕГИСТРИРОВАТЬСЯ
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
