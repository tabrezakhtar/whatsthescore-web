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
        <img src="/ball.png" alt="Logo" class="header__logo"/>whatsthescore
      </div>

      <ul className="header__menu">
        <li className="menu__item"><Link to="/">Stats</Link></li>
        <li className="menu__item"><Link to="/three">About</Link></li>
      </ul>
        
    </header>

    <Switch>
      <Route exact path='/' component={App}/>
    </Switch>

    <footer className="footer">
      <div>Icons made by <a href="https://www.flaticon.com/authors/freepik" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a></div>
    </footer>
  </BrowserRouter>, document.getElementById('root'));

serviceWorker.unregister();