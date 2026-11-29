import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import Rating from '@mui/material/Rating';
import { useNavigate } from 'react-router-dom';
import './Comp.css';

export default function Myfilms() {
  const navigate = useNavigate();
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status === 'NULL') {
          navigate('/signin');
          return;
        }
        fetch('http://localhost:8080/allmyfilms')
          .then((res) => res.json())
          .then((result) => setItems(result));
      })
      .catch(() => {});
  }, [navigate]);

  const handleSearch = (event) => {
    const headname = event.target.value;
    fetch('http://localhost:8080/allmyfilmssort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ headname }),
    })
      .then((res) => res.json())
      .then((result) => setItems(result));
  };

  return (
    <>
      <div className="forsearcharea">
        <FormControl variant="standard">
          <InputLabel htmlFor="search-my-films">ПОИСК В МОИХ ФИЛЬМАХ...</InputLabel>
          <Input id="search-my-films" onChange={handleSearch} />
        </FormControl>
      </div>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {items.map((cu) => (
            <Grid item key={cu.id}>
              <Card sx={{ minWidth: 320, maxWidth: 320, mt: 2 }} className="Cardstyle">
                <CardMedia
                  component="img"
                  height="250"
                  image={cu.cinemas?.urlimage || 'https://via.placeholder.com/320x250?text=No+Poster'}
                  alt={cu.cinemas?.headname}
                />
                <CardContent>
                  <Typography gutterBottom variant="h5">
                    {cu.cinemas?.headname}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Статус: {cu.statuscinema}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Моя оценка:
                  </Typography>
                  <Rating value={cu.ratinguser || 0} readOnly />
                  <Button
                    sx={{ mt: 1, width: '100%' }}
                    variant="contained"
                    onClick={() => navigate('/myonefilm', { state: cu })}
                  >
                    Подробнее / Оценить
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
