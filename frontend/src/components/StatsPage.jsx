import React from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableHead, TableRow, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import useLocalUrls from '../hooks/useLocalUrls';
import { format } from 'date-fns';

export default function StatsPage() {
  const { urls } = useLocalUrls();

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom>Statistics</Typography>

      {urls.length === 0 ? (
        <Typography>No shortened URLs created yet.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expires</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Details</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {urls.map(m => (
              <TableRow key={m.shortcode}>
                <TableCell>
                  <a href={`/r/${m.shortcode}`}>{`${window.location.origin}/r/${m.shortcode}`}</a>
                </TableCell>
                <TableCell>
                  <a href={m.longUrl} target="_blank" rel="noopener">{m.longUrl}</a>
                </TableCell>
                <TableCell>{format(new Date(m.createdAt), 'PPP p')}</TableCell>
                <TableCell>{format(new Date(m.expiresAt), 'PPP p')}</TableCell>
                <TableCell>{(m.clicks || []).length}</TableCell>
                <TableCell>
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      View
                    </AccordionSummary>
                    <AccordionDetails>
                      {(m.clicks || []).length === 0 ? (
                        <Typography>No clicks yet</Typography>
                      ) : (
                        (m.clicks || []).slice().reverse().map((c, i) => (
                          <Box key={i} sx={{ mb: 1 }}>
                            <Typography variant="body2">Time: {format(new Date(c.ts), 'PPP p')}</Typography>
                            <Typography variant="body2">Referrer: {c.referrer}</Typography>
                            <Typography variant="body2">UA: {c.ua}</Typography>
                            <Typography variant="body2">Timezone: {c.timezone}</Typography>
                          </Box>
                        ))
                      )}
                    </AccordionDetails>
                  </Accordion>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Box>
  );
}
