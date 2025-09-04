import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ShortenForm from './components/ShortenForm';
import StatsPage from './components/StatsPage';
import RedirectHandler from './components/RedirectHandler';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flex: 1 }}>AffordMed URL Shortener</Typography>
          <Button color="inherit" href="/">Shorten</Button>
          <Button color="inherit" href="/stats">Stats</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 2 }}>
        <Routes>
          <Route path="/" element={<ShortenForm />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/r/:shortcode" element={<RedirectHandler />} />
          <Route path="*" element={<div>404 — not found</div>} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
