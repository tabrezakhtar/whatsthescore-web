import React from 'react';
import { createRoot } from 'react-dom/client';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import GlobalStyles from '@mui/material/GlobalStyles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import { BrowserRouter, NavLink, Switch, Route, useHistory, useLocation } from 'react-router-dom'
import { createStore } from 'redux'
import { Provider, useSelector } from 'react-redux'
import rootReducer from './reducers'

import App from './App';
import Matches from './matches';
import About from './about';
import NotFound from './not-found';
import Menu from './menu';
import Hamburger from './menu/hamburger.jsx';

const store = createStore(
  rootReducer
)

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {main: '#D4F23A', contrastText: '#10150A'},
    background: {default: '#101313', paper: 'rgba(24, 31, 31, 0.72)'},
    text: {primary: '#F6F8F3', secondary: 'rgba(246, 248, 243, 0.7)'}
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: {fontFamily: 'Barlow Condensed, sans-serif'},
    h2: {fontFamily: 'Barlow Condensed, sans-serif'},
    h3: {fontFamily: 'Barlow Condensed, sans-serif'},
    h4: {fontFamily: 'Barlow Condensed, sans-serif'},
    h5: {fontFamily: 'Barlow Condensed, sans-serif'},
    h6: {fontFamily: 'Barlow Condensed, sans-serif'}
  },
  shape: {borderRadius: 20},
  components: {
    MuiButton: {
      styleOverrides: {
        root: {minHeight: 48, borderRadius: 14, textTransform: 'none', fontWeight: 600}
      }
    },
    MuiIconButton: {
      styleOverrides: {root: {minWidth: 48, minHeight: 48}}
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': {
            outline: '3px solid #D4F23A',
            outlineOffset: 3
          }
        }
      }
    }
  }
});

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <GlobalStyles styles={{
      html: {scrollbarGutter: 'stable', overflowX: 'hidden'},
      body: {overflowX: 'hidden', scrollbarColor: 'rgba(255,255,255,0.3) transparent'}
    }} />
    <Box sx={{
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh',
      '@supports (min-height: 100dvh)': {minHeight: '100dvh'},
      backgroundImage: `linear-gradient(180deg, rgba(7, 11, 12, 0.78), rgba(7, 11, 12, 0.94)), url(${import.meta.env.BASE_URL}bg.jpg)`,
      backgroundPosition: 'center',
      backgroundSize: 'cover',
      backgroundAttachment: 'fixed'
    }}>
      <Provider store={store}>
        <ActiveMatchGuard />
        <BrowserRouter>
          <RouteEffects />
          <Box component="a" href="#main-content" sx={{
            position: 'absolute',
            left: 8,
            top: 8,
            zIndex: 1300,
            p: 1.5,
            color: 'primary.contrastText',
            bgcolor: 'primary.main',
            transform: 'translateY(-150%)',
            '&:focus': {transform: 'translateY(0)'}
          }}>
            Skip to content
          </Box>
          <NavigationBar />

          <Container component="main" id="main-content" tabIndex={-1} maxWidth="sm" sx={{minWidth: 0, boxSizing: 'border-box', py: {xs: 2, sm: 4}, px: {xs: 1, sm: 3}, '&:focus': {outline: 'none'}}}>
            <Switch>
              <Route exact path='/' component={App}/>
              <Route exact path='/matches' component={Matches}/>
              <Route exact path='/about' component={About}/>
              <Route component={NotFound}/>
            </Switch>
          </Container>
        </BrowserRouter>
      </Provider>
    </Box>
  </ThemeProvider>
);

function NavigationBar() {
  const history = useHistory();
  const location = useLocation();

  function goBack() {
    if (location.key === 'default') {
      history.replace('/');
    } else {
      history.goBack();
    }

  }

  return (
    <AppBar position="static" elevation={0} sx={{background: 'transparent'}}>
      <Toolbar sx={{maxWidth: 600, width: '100%', minWidth: 0, boxSizing: 'border-box', mx: 'auto', px: {xs: 1, sm: 3}}}>
        {location.pathname !== '/' && (
          <Button color="inherit" startIcon={<ArrowBackIcon />} onClick={goBack} sx={{mr: 1}}>
            Back
          </Button>
        )}
        <Hamburger />
        <Typography
          component={NavLink}
          to="/"
          variant="h6"
          sx={{
            textDecoration: 'none',
            color: 'text.primary',
            '&:visited, &:hover, &:active': {color: 'text.primary'},
            flexGrow: 1,
            fontWeight: 600,
            letterSpacing: '0.04em'
          }}
        >
          WhatsTheScore
        </Typography>
        <Menu />
      </Toolbar>
    </AppBar>
  );
}

function RouteEffects() {
  const location = useLocation();
  const titles = {'/': 'Home', '/matches': 'Match history', '/about': 'About'};

  React.useEffect(() => {
    document.title = `WhatsTheScore | ${titles[location.pathname] || 'Page not found'}`;
    const heading = document.querySelector('[data-page-heading]');
    if (heading) heading.focus();
  }, [location.pathname]);

  return null;
}

function ActiveMatchGuard() {
  const startTime = useSelector(state => state.matches.startTime);

  React.useEffect(() => {
    if (!startTime) return undefined;

    const warnBeforeLeaving = event => {
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [startTime]);

  return null;
}
