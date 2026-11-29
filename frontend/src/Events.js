import * as React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Chip from '@mui/material/Chip';
import EventIcon from '@mui/icons-material/Event';
import './Comp.css';

export default function Events() {
  const [events, setEvents] = React.useState([]);
  const [films, setFilms] = React.useState([]);
  const [whouser, setWho] = React.useState('NULL');
  const [showCreate, setShowCreate] = React.useState(false);

  const [form, setForm] = React.useState({
    title: '',
    hallName: 'Зал №1 IMAX',
    eventDate: '2026-12-15 19:30',
    totalSeats: 30,
    ticketPrice: 15,
    description: '',
    cinemaId: '',
  });

  const loadEvents = React.useCallback(() => {
    fetch('http://localhost:8080/allevents')
      .then((res) => res.json())
      .then((result) => setEvents(result))
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    loadEvents();
    fetch('http://localhost:8080/allfilms')
      .then((res) => res.json())
      .then((result) => setFilms(result))
      .catch(() => {});
    fetch('http://localhost:8080/getprocessuser2')
      .then((r) => r.text())
      .then((status) => setWho(status))
      .catch(() => setWho('NULL'));
  }, [loadEvents]);

  const handleSearch = (e) => {
    fetch('http://localhost:8080/alleventssort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: e.target.value }),
    })
      .then((res) => res.json())
      .then((result) => setEvents(result))
      .catch(() => {});
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      hallName: form.hallName,
      eventDate: form.eventDate,
      totalSeats: Number(form.totalSeats),
      ticketPrice: Number(form.ticketPrice),
      description: form.description,
      cinema: form.cinemaId ? { id: Number(form.cinemaId) } : null,
    };
    const response = await fetch('http://localhost:8080/addevent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const sms = await response.text();
    alert(sms);
    if (sms.startsWith('1')) {
      setShowCreate(false);
      setForm({
        title: '',
        hallName: 'Зал №1 IMAX',
        eventDate: '2026-12-15 19:30',
        totalSeats: 30,
        ticketPrice: 15,
        description: '',
        cinemaId: '',
      });
      loadEvents();
    }
  };

  const handleAction = async (endpoint, id) => {
    const response = await fetch(`http://localhost:8080/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const sms = await response.text();
    alert(sms);
    loadEvents();
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EventIcon color="primary" fontSize="large" />
          <Typography variant="h4">Мероприятия и управление кинозалами</Typography>
        </Box>
        {whouser !== 'NULL' && (
          <Button variant="contained" onClick={() => setShowCreate(!showCreate)}>
            {showCreate ? 'Скрыть форму' : 'Создать кинопоказ'}
          </Button>
        )}
      </Box>

      <div className="forsearcharea" style={{ marginLeft: 0 }}>
        <FormControl variant="standard">
          <InputLabel htmlFor="search-events">ПОИСК ПО НАЗВАНИЮ ИЛИ ЗАЛУ...</InputLabel>
          <Input id="search-events" onChange={handleSearch} />
        </FormControl>
      </div>

      {showCreate && (
        <Card sx={{ p: 3, mb: 3, maxWidth: 650 }}>
          <Typography variant="h6" gutterBottom>
            Новое мероприятие
          </Typography>
          <Box component="form" onSubmit={handleCreate}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Название мероприятия"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Кинозал"
                  value={form.hallName}
                  onChange={(e) => setForm({ ...form, hallName: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Дата и время"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  type="number"
                  label="Всего мест"
                  value={form.totalSeats}
                  onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  type="number"
                  label="Цена билета"
                  value={form.ticketPrice}
                  onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Фильм из каталога</InputLabel>
                  <Select
                    value={form.cinemaId}
                    label="Фильм из каталога"
                    onChange={(e) => setForm({ ...form, cinemaId: e.target.value })}
                  >
                    <MenuItem value="">Без привязки к фильму</MenuItem>
                    {films.map((f) => (
                      <MenuItem key={f.id} value={f.id}>
                        {f.headname} ({f.year})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Описание"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </Grid>
            </Grid>
            <Button type="submit" variant="contained" color="success" sx={{ mt: 2 }}>
              Сохранить мероприятие
            </Button>
          </Box>
        </Card>
      )}

      <Grid container spacing={2}>
        {events.map((ev) => {
          const freeSeats = ev.totalSeats - ev.bookedSeats;
          return (
            <Grid item key={ev.id} xs={12} sm={6} md={4}>
              <Card className="Cardstyle" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Chip label={ev.hallName} color="primary" size="small" />
                    <Chip
                      label={`Свободно: ${freeSeats} / ${ev.totalSeats}`}
                      color={freeSeats > 0 ? 'success' : 'error'}
                      size="small"
                    />
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {ev.title}
                  </Typography>
                  {ev.cinema && (
                    <Typography variant="body2" color="text.secondary">
                      Фильм: <strong>{ev.cinema.headname}</strong>
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    Дата: {ev.eventDate}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Цена билета: {ev.ticketPrice} BYN
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                    {ev.description}
                  </Typography>
                  {whouser !== 'NULL' && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Button
                        variant="contained"
                        disabled={freeSeats <= 0}
                        onClick={() => handleAction('bookevent', ev.id)}
                      >
                        Забронировать место
                      </Button>
                      <Button
                        variant="outlined"
                        disabled={ev.bookedSeats <= 0}
                        onClick={() => handleAction('cancelbookevent', ev.id)}
                      >
                        Отменить бронь
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => handleAction('deleteevent', ev.id)}
                      >
                        Удалить мероприятие
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
