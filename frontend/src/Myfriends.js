import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import { useNavigate } from 'react-router-dom';
import './Comp.css';

export default function Myfriends() {
  const navigate = useNavigate();
  const [friends, setFriends] = React.useState([]);

  const loadFriends = React.useCallback(() => {
    fetch('http://localhost:8080/allmyfriend')
      .then((res) => res.json())
      .then((result) => setFriends(result))
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status === 'NULL') {
          navigate('/signin');
          return;
        }
        loadFriends();
      })
      .catch(() => {});
  }, [navigate, loadFriends]);

  const handleSearch = (event) => {
    const login = event.target.value;
    fetch('http://localhost:8080/allmyfriendsort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login }),
    })
      .then((res) => res.json())
      .then((result) => setFriends(result));
  };

  const removeFriend = async (rel) => {
    const response = await fetch('http://localhost:8080/deleteonmyfriend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rel),
    });
    const res = await response.text();
    if (res === 'GOOD') {
      loadFriends();
    } else {
      alert('Ошибка при удалении из друзей');
    }
  };

  return (
    <>
      <div className="forsearcharea">
        <FormControl variant="standard">
          <InputLabel htmlFor="search-my-friends">ПОИСК ДРУЗЕЙ...</InputLabel>
          <Input id="search-my-friends" onChange={handleSearch} />
        </FormControl>
      </div>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {friends.map((rel) => (
            <Grid item key={rel.id}>
              <Card sx={{ minWidth: 300, maxWidth: 320, mt: 2 }} className="Cardstyle">
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {rel.userstwo?.login}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Почта: {rel.userstwo?.email}
                  </Typography>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mb: 1 }}
                    onClick={() => navigate('/showusercollection', { state: rel.userstwo })}
                  >
                    Коллекция фильмов
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    onClick={() => removeFriend(rel)}
                  >
                    Удалить из друзей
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
