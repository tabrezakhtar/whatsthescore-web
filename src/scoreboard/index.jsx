import React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

function ScoreBoard({score}) {
  const games = score.games ? score.games.split('-') : ['0', '0'];
  const sets = score.sets || [];
  const playerSets = player => sets.map(set => set.split(' ')[0].split('-')[player]).join('  ') || '-';

  return (
    <Paper elevation={0} sx={{
      p: {xs: 1.5, sm: 2},
      minWidth: 0,
      border: '1px solid rgba(255,255,255,0.14)',
      background: 'rgba(24, 31, 31, 0.72)',
      backdropFilter: 'blur(18px)',
      borderRadius: '20px'
    }}>
      <Typography variant="overline" sx={{color: 'text.secondary', letterSpacing: '0.14em'}}>MATCH SCOREBOARD</Typography>
      <TableContainer sx={{overflow: 'visible'}}>
        <Table size="small" aria-label="match scoreboard" sx={{tableLayout: 'fixed', width: '100%'}}>
          <TableHead>
            <TableRow>
              <TableCell component="th" scope="col" sx={{width: '42%', color: 'text.secondary', border: 0}}>PLAYER</TableCell>
              <TableCell component="th" scope="col" align="center" sx={{width: '19.33%', color: 'text.secondary', border: 0}}>SETS</TableCell>
              <TableCell component="th" scope="col" align="center" sx={{width: '19.33%', color: 'text.secondary', border: 0}}>GAMES</TableCell>
              <TableCell component="th" scope="col" align="center" sx={{width: '19.33%', color: 'text.secondary', border: 0}}>POINTS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <ScoreRow name="Player1" setScore={playerSets(0)} games={games[0]} points={score.player1} />
            <ScoreRow name="Player2" setScore={playerSets(1)} games={games[1]} points={score.player2} />
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

function ScoreRow({name, setScore, games, points}) {
  return (
    <TableRow>
      <TableCell component="th" scope="row" sx={{borderColor: 'rgba(255,255,255,0.08)', fontWeight: 600}}>{name}</TableCell>
      <TableCell align="center" sx={{borderColor: 'rgba(255,255,255,0.08)', fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere'}}>{setScore}</TableCell>
      <TableCell align="center" sx={{borderColor: 'rgba(255,255,255,0.08)', fontVariantNumeric: 'tabular-nums'}}>{games}</TableCell>
      <TableCell align="center" sx={{borderColor: 'rgba(255,255,255,0.08)', color: 'primary.main', fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>{points}</TableCell>
    </TableRow>
  );
}

export default ScoreBoard;
