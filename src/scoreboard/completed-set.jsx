import React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function CompletedSet({set}) {
  const isTiebreak = set.split(' ').length > 1;
  let p1Score = 0;
  let p2Score = 0;
  let p1TbScore = null;
  let p2TbScore = null;

  if (set) {
    const games = set.split(' ');
    p1Score = games[0].split('-')[0];
    p2Score = games[0].split('-')[1];

    if (isTiebreak) {
      const tiebreakScore = set.split(' ')[1].replace('(','').replace(')','');
      p1TbScore = tiebreakScore.split('-')[0];
      p2TbScore = tiebreakScore.split('-')[1];
    }
  }

  return (
    <Grid container spacing={2}>
      <Grid size={6}>
        <Stack direction="row" spacing={1}>
          <Typography variant="h6">{p1Score}</Typography>
          <Typography variant="body2">{p1TbScore}</Typography>
        </Stack>
      </Grid>
      <Grid size={6}>
        <Stack direction="row" spacing={1}>
          <Typography variant="h6">{p2Score}</Typography>
          <Typography variant="body2">{p2TbScore}</Typography>
        </Stack>
      </Grid>
    </Grid>
  )
}

export default CompletedSet;
