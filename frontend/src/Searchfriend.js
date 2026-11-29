import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import { useNavigate } from 'react-router-dom';
import './Comp.css';

export default function Searchfriend() {
  const navigate = useNavigate();
  const [users, setUsers] = React.useState([]);

  React.useEffect(() => {
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => {
        if (status === 'NULL') {
          navigate('/signin');
          return;
        }
        fetch('http://localhost:8080/allusersforfriend')
          .then((res) => res.json())
          .then((result) => setUsers(result));
      })
      .catch(() => {});
  }, [navigate]);

  const handleSearch = (event) => {
    const login = event.target.value;
    fetch('http://localhost:8080/allusersforfriendsort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login }),
    })
      .then((res) => res.json())
      .then((result) => setUsers(result));
  };

  const addFriend = async (user) => {
    const response = await fetch('http://localhost:8080/addmyfriend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: user.id }),
    });
    const res = await response.text();
    if (res === 'GOOD') {
      alert('Пользователь добавлен в друзья');
    } else if (res === 'ERROR1') {
      alert('Этот пользователь уже у вас в друзьях');
    } else if (res === 'ERROR') {
      alert('Нельзя добавить самого себя в друзья');
    } else {
      alert('Требуется авторизация');
    }
  };

  return (
    <>
      <div className="forsearcharea">
        <FormControl variant="standard">
          <InputLabel htmlFor="search-friends">ПОИСК...</InputLabel>
          <Input id="search-friends" onChange={handleSearch} />
        </FormControl>
      </div>
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {users.map((u) => (
            <Grid item key={u.id}>
              <Card sx={{ minWidth: 300, maxWidth: 320, mt: 2 }} className="Cardstyle">
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Никнейм: {u.login}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Почта: {u.email}
                  </Typography>
                  <Button
                    fullWidth
                    variant="contained"
                    endIcon={<EditIcon />}
                    onClick={() => addFriend(u)}
                  >
                    ДОБАВИТЬ В ДРУЗЬЯ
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
