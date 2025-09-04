import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert } from '@mui/material';
import useLocalUrls from '../hooks/useLocalUrls';
import logger from '../middleware/logger';
import { isValidUrl, isValidIntegerString, shortcodeRegex } from '../utils/validators';
import ShortUrlCard from './ShortUrlCard';

export default function ShortenForm() {
  const { createShortLink } = useLocalUrls();
  const [longUrl, setLongUrl] = useState('');
  const [validity, setValidity] = useState('');
  const [shortcode, setShortcode] = useState('');
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!isValidUrl(longUrl)) {
      setError('Please enter a valid http(s) URL.');
      logger.log('validation_error', { field: 'longUrl', value: longUrl });
      return;
    }
    if (validity && !isValidIntegerString(validity)) {
      setError('Validity must be a positive integer (minutes).');
      logger.log('validation_error', { field: 'validity', value: validity });
      return;
    }
    if (shortcode && !shortcodeRegex.test(shortcode)) {
      setError('Shortcode must be 3-30 chars (A-Z a-z 0-9 _ -).');
      logger.log('validation_error', { field: 'shortcode', value: shortcode });
      return;
    }

    try {
      logger.log('shorten_form_submit', { longUrl, validity, shortcode });
      const mapping = createShortLink({
        longUrl,
        preferredShortcode: shortcode || null,
        validityMinutes: validity ? Number(validity) : undefined
      });
      setResult(mapping);
    } catch (err) {
      setError(err.message || 'Unable to create short link.');
      logger.log('shorten_error', { message: err.message });
    }
  };

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>AffordMed URL Shortener</Typography>

      <Box component="form" onSubmit={onSubmit} sx={{ display: 'grid', gap: 2 }}>
        <TextField label="Original (long) URL" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} required fullWidth />
        <TextField label="Validity (minutes) — optional (default 30)" value={validity} onChange={(e) => setValidity(e.target.value)} />
        <TextField label="Preferred Shortcode — optional" value={shortcode} onChange={(e) => setShortcode(e.target.value)} />
        {error && <Alert severity="error">{error}</Alert>}

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" type="submit">Create Short Link</Button>
          <Button variant="outlined" href="/stats">View Statistics</Button>
        </Box>
      </Box>

      {result && <Box sx={{ mt: 3 }}><ShortUrlCard mapping={result} /></Box>}
    </Box>
  );
}
