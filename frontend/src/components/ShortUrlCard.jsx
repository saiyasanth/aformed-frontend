import React from 'react';
import { Card, CardContent, Typography, Button, Stack } from '@mui/material';
import { format } from 'date-fns';
import logger from '../middleware/logger';

export default function ShortUrlCard({ mapping }) {
  const shortUrl = `${window.location.origin}/r/${mapping.shortcode}`;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      logger.log('shortlink_copied', { shortcode: mapping.shortcode });

    } catch (e) {
      logger.log('shortlink_copy_failed', { shortcode: mapping.shortcode });
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Short Link</Typography>
        <Typography sx={{ wordBreak: 'break-all' }}>{shortUrl}</Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button variant="contained" onClick={onCopy}>Copy</Button>
          <Button variant="outlined" href={`/r/${mapping.shortcode}`} target="_blank" rel="noopener">Open</Button>
        </Stack>

        <Typography sx={{ mt: 2, color: 'text.secondary' }}>
          Expires: {format(new Date(mapping.expiresAt), 'PPP p')}
        </Typography>
      </CardContent>
    </Card>
  );
}
