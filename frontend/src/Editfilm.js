import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';

export default function Editfilm() {
  const location = useLocation();
  const navigate = useNavigate();
  const film = location.state;

  const [form, setForm] = React.useState({
    id: film?.id || 0,
    headname: film?.headname || '',
    urlimage: film?.urlimage || '',
    director: film?.director || '',
    zhanr: film?.zhanr || '',
    aboutis: film?.aboutis || '',
    year: film?.year || '',
  });

  if (!film) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Фильм не выбран для редактирования.</Typography>
      </Container>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8080/editfilm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, year: Number(form.year) }),
    });
    const sms = await response.text();
    alert(sms);
    if (sms.startsWith('1')) {
      navigate('/allfilms');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" gutterBottom align="center">
          Редактирование фильма
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Название"
                value={form.headname}
                onChange={(e) => setForm({ ...form, headname: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Постер (URL)"
                value={form.urlimage}
                onChange={(e) => setForm({ ...form, urlimage: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Режиссер"
                value={form.director}
                onChange={(e) => setForm({ ...form, director: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Жанр"
                value={form.zhanr}
                onChange={(e) => setForm({ ...form, zhanr: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Описание"
                value={form.aboutis}
                onChange={(e) => setForm({ ...form, aboutis: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Год"
                type="number"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </Grid>
          </Grid>
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
            Сохранить изменения
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
