import React, {useEffect, useRef, useState} from "react";
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import UndoIcon from '@mui/icons-material/Undo';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import FlagIcon from '@mui/icons-material/Flag';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import game from './whatsthescorelib/game';
import ScoreBoard from './scoreboard';
import Clock from './clock';

const glassPanel = {
  p: {xs: 2, sm: 3},
  border: '1px solid rgba(255,255,255,0.14)',
  background: 'rgba(24, 31, 31, 0.72)',
  backdropFilter: 'blur(18px)',
  boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
  borderRadius: '20px'
};

function AnimatedScore({value, large = false}) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={String(value)}
        initial={{opacity: 0, y: value === 'Ad' ? 8 : 18}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: value === 'Ad' ? -8 : -18}}
        transition={{duration: 0.22}}
        style={{display: 'inline-block', fontFamily: 'Barlow Condensed, sans-serif', fontSize: large ? 'clamp(4.5rem, 22vw, 8rem)' : '2rem', lineHeight: 0.9}}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

function App({matches, stopWatch, dispatch, history}) {

  const score = matches.runningScore;
  const isMatchDone = Boolean(score.sets && score.sets.length > 4);
  const [dialog, setDialog] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const previousScore = useRef(null);
  const canUndo = game.runningScore.length > 1;

  useEffect(() => {
    if (!previousScore.current) {
      previousScore.current = score;
      return undefined;
    }

    const pointText = formatScoreAnnouncement(score);
    const winText = score.setWon || score.setLost
      ? ' Set won.'
      : score.gameWon || score.gameLost
        ? ' Game won.'
        : '';
    setLiveAnnouncement(`${pointText}${winText}`);
    setAnnouncement(score.setWon || score.setLost ? 'Set complete' : score.gameWon || score.gameLost ? 'Game complete' : '');
    previousScore.current = score;

    if (score.gameWon || score.gameLost || score.setWon || score.setLost) {
      const timeout = setTimeout(() => setAnnouncement(''), 1800);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [score]);

  function vibrate() {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(35);
    }
  }

  function winPoint() {
    game.winPoint();
    vibrate();
    //todo - move these to actions
    dispatch({type: 'UPDATE_RUNNING_SCORE', payload: game.getRunningScore()});
  }

  function losePoint() {
    game.losePoint();
    vibrate();
    dispatch({type: 'UPDATE_RUNNING_SCORE', payload: game.getRunningScore()});
  }

  function undoPoint() {
    if (!canUndo) return;
    game.undo();
    dispatch({type: 'UPDATE_RUNNING_SCORE', payload: game.getRunningScore()});
  }

  function reset() {
    game.endGame();
    dispatch({type: 'UPDATE_RUNNING_SCORE', payload: game.getRunningScore()});
    dispatch({type: 'RESET_STOPWATCH'});
  }

  function endMatch() {
    dispatch({type: 'ADD_MATCH', payload: game.getRunningScore()});
    dispatch({type: 'FINISH_MATCH'});
    dispatch({type: 'RESET_STOPWATCH'});
    game.endGame();
    history.push('/matches');
  }

  function saveTime(time) {
    dispatch({type: 'UPDATE_STOPWATCH', payload: time});
  }

  function startMatch() {
    dispatch({type: 'START_MATCH'});
  }

  function confirmAction() {
    if (dialog === 'reset') {
      reset();
    } else if (dialog === 'finish') {
      endMatch();
    }
    setDialog(null);
  }

  const currentScore = score.gameWon || score.gameLost ? {player1: 0, player2: 0} : score;

  return (
    <MotionConfig reducedMotion="user">
      <Stack spacing={2.5} sx={{minWidth: 0}}>
        <Box aria-live="polite" aria-atomic="true" role="status" sx={{
          position: 'absolute',
          width: 1,
          height: 1,
          p: 0,
          m: -1,
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          whiteSpace: 'nowrap',
          border: 0
        }}>
          {liveAnnouncement}
        </Box>
        <motion.div initial={{opacity: 0, y: 12}} animate={{opacity: 1}} transition={{duration: 0.3}}>
          <Stack direction="row" sx={{justifyContent: 'center'}}>
            <Stack direction="row" spacing={1} sx={{alignItems: 'center', px: 2, py: 0.75, borderRadius: 99, bgcolor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.14)'}}>
              <BoxDot />
              <Clock startTime={stopWatch.stopWatch} saveTime={saveTime} run={matches.startTime}/>
            </Stack>
          </Stack>
        </motion.div>

        <motion.div initial={{opacity: 0, y: 16}} animate={{opacity: 1}} transition={{duration: 0.35, delay: 0.06}}>
          <Stack spacing={3} sx={{...glassPanel, minWidth: 0}}>
            <Box sx={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(96px, auto) minmax(0, 1fr)', alignItems: 'end', minWidth: 0}}>
              <PlayerScore name="Player1" value={currentScore.player1} />
              <Typography component="h1" tabIndex={-1} data-page-heading sx={{color: 'text.secondary', fontSize: '0.75rem', letterSpacing: '0.18em', textAlign: 'center', outline: 'none'}}>CURRENT GAME</Typography>
              <PlayerScore name="Player2" value={currentScore.player2} align="right" />
            </Box>
          </Stack>
        </motion.div>

        <ScoreBoard score={score}/>

        {!matches.startTime ? (
          <Button variant="contained" size="large" onClick={startMatch} fullWidth sx={{minHeight: 64, fontSize: '1.1rem'}}>Start match</Button>
        ) : (
          <>
            <Stack direction="row" spacing={1.5} sx={{minWidth: 0}}>
              <Button disabled={isMatchDone} variant="outlined" color="inherit" onClick={losePoint} fullWidth sx={{minHeight: 88, minWidth: 0, px: {xs: 1, sm: 2}, fontSize: 'clamp(0.78rem, 3.5vw, 1rem)'}}>− Point lost</Button>
              <Button disabled={isMatchDone} variant="contained" onClick={winPoint} fullWidth sx={{minHeight: 88, minWidth: 0, px: {xs: 1, sm: 2}, fontSize: 'clamp(0.78rem, 3.5vw, 1rem)'}}>+ Point won</Button>
            </Stack>
            <Stack direction="row" spacing={1} sx={{justifyContent: 'center'}}>
              <Tooltip title="Undo last point">
                <span><IconButton aria-label="undo point" disabled={!canUndo} onClick={undoPoint} color="inherit"><UndoIcon /></IconButton></span>
              </Tooltip>
              <Tooltip title="Reset match">
                <IconButton aria-label="reset match" onClick={() => setDialog('reset')} color="inherit"><RestartAltIcon /></IconButton>
              </Tooltip>
              <Tooltip title="Finish match">
                <IconButton aria-label="finish match" onClick={() => setDialog('finish')} color="inherit"><FlagIcon /></IconButton>
              </Tooltip>
            </Stack>
          </>
        )}

        <AnimatePresence>
          {announcement && (
            <motion.div initial={{opacity: 0, y: 8}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} transition={{duration: 0.2}}>
              <Alert severity="success" sx={{pointerEvents: 'none', bgcolor: 'rgba(212,242,58,0.14)', color: 'primary.main'}}> {announcement}</Alert>
            </motion.div>
          )}
        </AnimatePresence>

        <Dialog open={Boolean(dialog)} onClose={() => setDialog(null)}>
          <DialogTitle>{dialog === 'reset' ? 'Reset match?' : 'Finish match?'}</DialogTitle>
          <DialogContent>
            <Typography color="text.secondary">
              {dialog === 'reset' ? 'Current progress will be cleared.' : 'Save this match and return to match history?'}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialog(null)} color="inherit">Cancel</Button>
            <Button onClick={confirmAction} variant="contained">{dialog === 'reset' ? 'Reset' : 'Finish'}</Button>
          </DialogActions>
        </Dialog>
      </Stack>
    </MotionConfig>
  );
};

function BoxDot() {
  return <span aria-hidden="true" style={{width: 7, height: 7, borderRadius: '50%', background: '#D4F23A', display: 'inline-block'}} />;
}

function formatScoreAnnouncement(score) {
  const player1 = score.player1 === 'Ad' ? 'advantage' : score.player1;
  const player2 = score.player2 === 'Ad' ? 'advantage' : score.player2;
  const pointText = player1 === 40 && player2 === 40
    ? 'Deuce'
    : `Player 1 ${player1}, Player 2 ${player2}`;
  return `${pointText}. Games ${score.games || '0-0'}.`;
}

function PlayerScore({name, value, align = 'left'}) {
  return (
    <Stack spacing={1} sx={{minWidth: 0, alignItems: align === 'right' ? 'flex-end' : 'flex-start'}}>
      <Typography variant="overline" sx={{color: 'text.secondary', letterSpacing: '0.12em'}}>{name}</Typography>
      <AnimatedScore value={value} large />
    </Stack>
  );
}

const mapStateToProps = state => ({
  matches: state.matches,
  stopWatch: state.stopWatch
})

export const AppRaw = App;
export default withRouter(connect(mapStateToProps)(App))

