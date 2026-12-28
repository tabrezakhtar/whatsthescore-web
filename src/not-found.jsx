import React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <Stack spacing={2} sx={{alignItems: 'flex-start'}}>
      <Typography variant="h1" component="h1" tabIndex={-1} data-page-heading sx={{outline: 'none'}}>404</Typography>
      <Typography variant="h5" component="h2">Page not found</Typography>
      <Typography color="text.secondary">That page does not exist.</Typography>
      <Button component={Link} to="/" variant="contained">Return home</Button>
    </Stack>
  );
}

export default NotFound;
