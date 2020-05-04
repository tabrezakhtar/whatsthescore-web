import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import { BrowserRouter, Link, Switch, Route } from 'react-router-dom'

import './sass/main.scss';
import App from './App';

ReactDOM.render(
  <BrowserRouter>
    <header className="header">
      <div class="header__logo-box">
        <img src="/ball.png" alt="Logo" class="header__logo"/>whatsthescore
      </div>
{/* 
      <ul className="header__menu">
        <li className="menu__item"><Link to="/">2x2</Link></li>
        <li className="menu__item"><Link to="/three">3x2</Link></li>
        <li className="menu__item"><Link to="/one">1x1</Link></li>
        <li className="menu__item"><Link to="/side">with sidebar</Link></li>
        <li className="menu__item"><Link to="/forms">forms</Link></li>
      </ul> */}
        
    </header>

    <Switch>
      <Route exact path='/' component={App}/>
    </Switch>

    <footer className="footer">
      <div>Icons made by <a href="https://www.flaticon.com/authors/freepik" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a></div>
    </footer>
  </BrowserRouter>, document.getElementById('root'));

serviceWorker.unregister();