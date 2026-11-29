import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import AddBoxIcon from '@mui/icons-material/AddBox';

export default function Addnewfilm() {
  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status === 'NULL') {
          window.location.replace('/');
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const models = {
      headname: data.get('headname'),
      urlimage: data.get('urlimage'),
      director: data.get('director'),
      zhanr: data.get('zhanr'),
      aboutis: data.get('aboutis'),
      year: Number(data.get('year')),
    };

    if (
      !models.headname ||
      !models.urlimage ||
      !models.director ||
      !models.zhanr ||
      !models.aboutis ||
      !models.year
    ) {
      alert('Заполните все поля!');
      return;
    }

    const response = await fetch('http://localhost:8080/addnewfilm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(models),
    });
    const sms = await response.text();
    alert(sms);
    if (sms.startsWith('1')) {
      window.location.replace('/allfilms');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box sx={{ marginTop: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar sx={{ m: 1, bgcolor: '#FF0000' }}>
          <AddBoxIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Добавление Фильма
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField name="headname" required fullWidth label="Название фильма" autoFocus />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth label="Постер фильма (URL)" name="urlimage" />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth label="Режиссер" name="director" />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth label="Жанр" name="zhanr" />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth label="Описание" name="aboutis" multiline rows={2} />
            </Grid>
            <Grid item xs={12}>
              <TextField required fullWidth label="Год" name="year" type="number" />
            </Grid>
          </Grid>
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
            Добавить
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
