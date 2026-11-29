import * as React from 'react';
import { useLocation } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import Rating from '@mui/material/Rating';
import './Comp.css';

export default function Showusercollection() {
  const location = useLocation();
  const friendUser = location.state;
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    if (!friendUser?.id) return;
    fetch('http://localhost:8080/showusercollection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: friendUser.id }),
    })
      .then((res) => res.json())
      .then((result) => setItems(result))
      .catch(() => {});
  }, [friendUser]);

  const handleSearch = (event) => {
    if (!friendUser?.id) return;
    fetch('http://localhost:8080/showusercollectionsort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: friendUser.id, headname: event.target.value }),
    })
      .then((res) => res.json())
      .then((result) => setItems(result));
  };

  if (!friendUser) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Пользователь не выбран.</Typography>
      </Container>
    );
  }

  return (
    <>
      <div className="forsearcharea">
        <Typography variant="h5" gutterBottom>
          Коллекция пользователя: {friendUser.login}
        </Typography>
        <FormControl variant="standard">
          <InputLabel htmlFor="search-friend-films">ПОИСК...</InputLabel>
          <Input id="search-friend-films" onChange={handleSearch} />
        </FormControl>
      </div>
      <Container maxWidth="xl">
        {items.length === 0 ? (
          <Typography sx={{ mt: 2 }} color="text.secondary">
            Коллекция пуста или скрыта настройками приватности.
          </Typography>
        ) : (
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
                    <Rating value={cu.ratinguser || 0} readOnly />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
}
