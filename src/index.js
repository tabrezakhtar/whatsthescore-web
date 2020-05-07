import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import { BrowserRouter, NavLink, Switch, Route } from 'react-router-dom'
import './sass/main.scss';
import App from './App';
import About from './about';

ReactDOM.render(
  <BrowserRouter>
    <header className="header">
      <div className="header__logo-box">
        <img src="/ball.png" alt="Logo" className="header__logo"/>whatsthescore
      </div>

      <ul className="header__menu">
        <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/">Home</NavLink></li>
        <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/matches">Matches</NavLink></li>
        <li className="menu__item"><NavLink exact activeClassName="header__menu-active"to="/about">About</NavLink></li>
      </ul>
        
    </header>

    <Switch>
      <Route exact path='/' component={App}/>
      <Route exact path='/about' component={About}/>
    </Switch>
  </BrowserRouter>, document.getElementById('root'));

serviceWorker.unregister();