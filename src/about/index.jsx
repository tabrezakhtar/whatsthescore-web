import React from 'react'
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function About() {
  return (
    <Stack spacing={2}>
      <Typography component="h1" variant="h1" tabIndex={-1} data-page-heading sx={{outline: 'none'}}>About</Typography>
      <Typography>A simple score keeper app for forgetful tennis players!</Typography>
      <Typography>Built with React and MUI.</Typography>
      <Typography component="h2" variant="h2">How to use it</Typography>
      <Typography component="ol" sx={{pl: 3}}>
        <li>Start a new match from the home screen.</li>
        <li>Tap <strong>+ Point won</strong> or <strong>- Point lost</strong> after each point.</li>
        <li>Use <strong>Undo</strong> to reverse the last point, or <strong>Reset</strong> to start the match again.</li>
        <li>Select <strong>Finish match</strong> when the match is complete.</li>
        <li>Open <strong>Matches</strong> to review completed match scores.</li>
      </Typography>
      <Typography>Fonts:</Typography>
      <Link href="https://www.dafont.com/the-led-display-st.font">The Led Display St</Link>
      <Link href="https://fonts.google.com/specimen/Roboto">Roboto</Link>
    </Stack>
  )
}

export default About;