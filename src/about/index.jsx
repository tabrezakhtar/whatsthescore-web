import React from 'react'
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function About() {
  return (
    <Stack spacing={2}>
      <Typography component="h1" variant="h1" tabIndex={-1} data-page-heading>About</Typography>
      <Typography>A simple score keeper app for forgetful tennis players!</Typography>
      <Typography>Built with React and MUI.</Typography>
      <Typography>Icons made by:</Typography>
      <Typography>
        <Link href="https://www.flaticon.com/authors/freepik">Freepik</Link>{' '}
        <Link href="https://www.flaticon.com/authors/vectors-market">Vectors Market</Link>{' '}
        from <Link href="https://www.flaticon.com/">www.flaticon.com</Link>
      </Typography>
      <Typography>Fonts:</Typography>
      <Link href="https://www.dafont.com/the-led-display-st.font">The Led Display St</Link>
      <Link href="https://fonts.google.com/specimen/Roboto">Roboto</Link>
    </Stack>
  )
}

export default About;