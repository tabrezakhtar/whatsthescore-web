import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function CurrentSet({games}) {
  let p1Score = 0;
  let p2Score = 0;

  if (games) {
    p1Score = games.split('-')[0];
    p2Score = games.split('-')[1];
  }

  return (
    <Grid container spacing={2}>
      <Grid size={6}><Typography variant="h5">{p1Score}</Typography></Grid>
      <Grid size={6}><Typography variant="h5">{p2Score}</Typography></Grid>
    </Grid>
  )
}

export default CurrentSet;
