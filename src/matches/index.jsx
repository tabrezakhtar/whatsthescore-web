import React from 'react'
import { connect } from 'react-redux'
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import ScoreBoard from '../scoreboard';

function Matches({matches}) {
  return (
    <Stack spacing={3}>
      <Typography component="h1" variant="h1" tabIndex={-1} data-page-heading sx={{outline: 'none'}}>Match history</Typography>
      <Stack direction="row" spacing={1} sx={{flexWrap: 'wrap'}}>
        <Button component={Link} to="/" variant="contained">New match</Button>
        <Button component={Link} to="/" variant="outlined" color="inherit">Home</Button>
      </Stack>
      {!matches.completedMatches.length && (
        <Typography variant="h6">There are no completed matches.</Typography>
      )}
      <Stack spacing={2}>
        {matches.completedMatches.map((score, index) => {
            return <Card key={`${score.startTime}-${index}`}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography>{new Date(score.startTime).toDateString()}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(score.startTime).toLocaleTimeString()} to {new Date(score.endTime).toLocaleTimeString()}
                  </Typography>
              <ScoreBoard score={score} />
                </Stack>
              </CardContent>
            </Card>
        })}
      </Stack>
    </Stack>
  )
}

const mapStateToProps = state => ({
  matches: state.matches
})

export const MatchesRaw = Matches;
export default connect(mapStateToProps)(Matches)