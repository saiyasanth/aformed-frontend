import React, { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Alert, CircularProgress, Button } from '@mui/material';
import * as urlService from '../services/urlService';
import logger from '../middleware/logger';

export default function RedirectHandler() {
  const { shortcode } = useParams();
  const [state, setState] = useState({ status: 'loading', msg: '' });

  useEffect(() => {
    const mapping = urlService.findMapping(shortcode);
    if (!mapping) {
      logger.log('redirect_missing_or_expired', { shortcode });
      setState({ status: 'error', msg: 'Short link not found or expired.' });
      return;
    }

    const metadata = {
      referrer: document.referrer || 'direct',
      ua: navigator.userAgent || 'unknown',
      timezone: (Intl && Intl.DateTimeFormat) ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'unknown'
    };

    urlService.recordClick(shortcode, metadata);
    logger.log('redirect_success', { shortcode, to: mapping.longUrl });

   
    setTimeout(() => { window.location.href = mapping.longUrl; }, 250);
  }, [shortcode]);

  if (state.status === 'loading') {
    return (
      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Redirecting…</Typography>
      </Box>
    );
  }

  if (state.status === 'error') {
    return (
      <Box sx={{ mt: 6 }}>
        <Alert severity="error">{state.msg}</Alert>
        <Button sx={{ mt: 2 }} component={RouterLink} to="/">Back to home</Button>
      </Box>
    );
  }

  return null;
}
