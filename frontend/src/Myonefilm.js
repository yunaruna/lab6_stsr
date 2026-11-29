import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import './Comp.css';

export default function Myonefilm() {
  const location = useLocation();
  const navigate = useNavigate();
  const cu = location.state;

  const [statuscinema, setStatuscinema] = React.useState(cu?.statuscinema || 'Без статуса просмотра');
  const [ratinguser, setRatinguser] = React.useState(cu?.ratinguser || 0);

  if (!cu) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Фильм не выбран.</Typography>
      </Container>
    );
  }

  const handleSave = async () => {
    const response = await fetch('http://localhost:8080/savechangemyfilm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: cu.id,
        statuscinema,
        ratinguser,
      }),
    });
    const sms = await response.text();
    alert(sms);
    if (sms.startsWith('1')) {
      navigate('/myfilms');
    }
  };

  const handleDelete = async () => {
    const response = await fetch('http://localhost:8080/deleteonemyfilm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: cu.cinemas.id }),
    });
    const sms = await response.text();
    alert(sms);
    if (sms.startsWith('1')) {
      navigate('/myfilms');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <img
            src={cu.cinemas?.urlimage || 'https://via.placeholder.com/500x600?text=No+Poster'}
            alt={cu.cinemas?.headname}
            style={{ width: '100%', borderRadius: 8, maxHeight: 600, objectFit: 'cover' }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="Cardstyle">
            <CardContent>
              <Typography variant="h4" gutterBottom>
                {cu.cinemas?.headname}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {cu.cinemas?.director} - {cu.cinemas?.year}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Жанр: {cu.cinemas?.zhanr}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                О фильме: {cu.cinemas?.aboutis}
              </Typography>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Статус фильма</InputLabel>
                <Select
                  value={statuscinema}
                  label="Статус фильма"
                  onChange={(e) => setStatuscinema(e.target.value)}
                >
                  <MenuItem value="Без статуса просмотра">Без статуса просмотра</MenuItem>
                  <MenuItem value="Буду смотреть">Буду смотреть</MenuItem>
                  <MenuItem value="Просмотрено">Просмотрено</MenuItem>
                  <MenuItem value="Брошено">Брошено</MenuItem>
                </Select>
              </FormControl>

              <Typography variant="body2">
                Оценка фильма на портале: {cu.cinemas?.rating} ({cu.cinemas?.marks})
              </Typography>
              <Rating value={cu.cinemas?.rating || 0} precision={0.5} readOnly sx={{ mb: 2 }} />

              <Typography variant="body2">Моя оценка:</Typography>
              <Rating
                value={ratinguser}
                onChange={(_, newValue) => setRatinguser(newValue || 0)}
                sx={{ mb: 3 }}
              />

              <Button
                fullWidth
                variant="contained"
                color="success"
                endIcon={<EditIcon />}
                onClick={handleSave}
                sx={{ mb: 1.5 }}
              >
                СОХРАНИТЬ СТАТУС ПРОСМОТРА И ОЦЕНКУ К ФИЛЬМУ
              </Button>
              <Button
                fullWidth
                variant="contained"
                endIcon={<EditIcon />}
                onClick={handleDelete}
              >
                УБРАТЬ ИЗ МОИХ ФИЛЬМОВ
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
