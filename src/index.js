import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import { BrowserRouter, Link, Switch, Route } from 'react-router-dom'
import './sass/main.scss';
import App from './App';

ReactDOM.render(
  <BrowserRouter>
    <header className="header">
      <div className="header__logo-box">
        <img src="/ball.png" alt="Logo" className="header__logo"/>whatsthescore
      </div>

      <ul className="header__menu">
        <li className="menu__item"><Link to="/">Stats</Link></li>
        <li className="menu__item"><Link to="/">Stats</Link></li>
        <li className="menu__item"><Link to="/three">About</Link></li>
      </ul>
        
    </header>

    <Switch>
      <Route exact path='/' component={App}/>
    </Switch>
  </BrowserRouter>, document.getElementById('root'));

serviceWorker.unregister();