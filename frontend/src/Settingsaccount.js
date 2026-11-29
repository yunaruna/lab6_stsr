import * as React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Divider from '@mui/material/Divider';
import { useNavigate } from 'react-router-dom';

export default function Settingsaccount() {
  const navigate = useNavigate();
  const [showotherfilms, setShowotherfilms] = React.useState(false);
  const [showforaddfr, setShowforaddfr] = React.useState(false);
  const [oldPass, setOldPass] = React.useState('');
  const [newPass, setNewPass] = React.useState('');
  const [confirmPass, setConfirmPass] = React.useState('');

  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status === 'NULL') {
          navigate('/signin');
          return;
        }
        fetch('http://localhost:8080/getAccount')
          .then((res) => res.json())
          .then((acc) => {
            if (acc) {
              setShowotherfilms(Boolean(acc.showotherfilms));
              setShowforaddfr(Boolean(acc.showforaddfr));
            }
          });
      })
      .catch(() => {});
  }, [navigate]);

  const savePrivacy = async () => {
    const response = await fetch('http://localhost:8080/savechangemyaccount', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ showotherfilms, showforaddfr }),
    });
    alert(await response.text());
  };

  const savePassword = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8080/savemynewpass', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: oldPass, password: newPass, email: confirmPass }),
    });
    const msg = await response.text();
    alert(msg);
    if (msg.startsWith('1')) {
      setOldPass('');
      setNewPass('');
      setConfirmPass('');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" gutterBottom>
          Настройки видимости и аккаунта
        </Typography>
        <FormControlLabel
          control={<Switch checked={showotherfilms} onChange={(e) => setShowotherfilms(e.target.checked)} />}
          label="Показывать мою коллекцию фильмов друзьям"
        />
        <br />
        <FormControlLabel
          control={<Switch checked={showforaddfr} onChange={(e) => setShowforaddfr(e.target.checked)} />}
          label="Разрешить другим пользователям находить меня и добавлять в друзья"
        />
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" onClick={savePrivacy}>
            Сохранить настройки приватности
          </Button>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h6" gutterBottom>
          Смена пароля
        </Typography>
        <Box component="form" onSubmit={savePassword}>
          <TextField
            fullWidth
            margin="normal"
            label="Старый пароль"
            type="password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Новый пароль"
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Повторите новый пароль"
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />
          <Button type="submit" variant="contained" color="secondary" sx={{ mt: 2 }}>
            Изменить пароль
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
