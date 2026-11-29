import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import './Comp.css';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import Rating from '@mui/material/Rating';
import InputLabel from '@mui/material/InputLabel';
import { useNavigate } from 'react-router-dom';

export default function Allfilms() {
  const navigate = useNavigate();
  const [whouser, setWho] = React.useState('NULL');
  const [item, setItem] = React.useState([]);

  React.useEffect(() => {
    fetch('http://localhost:8080/allfilms')
      .then((res) => res.json())
      .then((result) => setItem(result))
      .catch(() => {});

    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => setWho(status))
      .catch(() => setWho('NULL'));
  }, []);

  async function addonmyfilms(myfilm) {
    const response = await fetch('http://localhost:8080/addmyfilm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(myfilm),
    });
    const res = await response.text();
    if (res === 'ERROR') {
      alert('Данный фильм уже есть в вашей коллекции');
    } else if (res === 'GOOD') {
      alert('Фильм добавлен в вашу коллекцию');
    } else {
      alert('Сначала войдите в систему');
    }
  }

  function editfilm(myfilm) {
    navigate('/editfilm', { state: myfilm });
  }

  const handleChange = (event) => {
    const headname = event.target.value;
    fetch('http://localhost:8080/allfilmssort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ headname }),
    })
      .then((res) => res.json())
      .then((result) => setItem(result))
      .catch(() => {});
  };

  return (
    <>
      <div className="forsearcharea">
        <FormControl variant="standard">
          <InputLabel htmlFor="idmarka">ПОИСК...</InputLabel>
          <Input id="idmarka" onChange={handleChange} />
        </FormControl>
      </div>
      <Container component="main" maxWidth="xl">
        <Grid container spacing={2}>
          {item.map((film) => (
            <Grid item key={film.id}>
              <Card sx={{ minWidth: 320, maxWidth: 320, mt: 2 }} className="Cardstyle">
                <CardMedia
                  component="img"
                  height="250"
                  image={film.urlimage || 'https://via.placeholder.com/320x250?text=No+Poster'}
                  alt={film.headname}
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    {film.headname}
                  </Typography>
                  {whouser === 'ADMIN' && (
                    <Button
                      sx={{ mt: 0, mb: 1 }}
                      size="small"
                      variant="contained"
                      onClick={() => editfilm(film)}
                    >
                      Редактировать
                    </Button>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    {film.director} - {film.year}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Жанр: {film.zhanr}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Оценок фильма на портале: {film.marks}
                  </Typography>
                  <Rating name="half-rating-read" value={film.rating || 0} precision={0.5} readOnly />
                  {whouser !== 'NULL' && (
                    <Button
                      sx={{ mt: 1, width: '100%' }}
                      variant="contained"
                      onClick={() => addonmyfilms(film)}
                      endIcon={<EditIcon />}
                    >
                      Добавить в мои фильмы
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
