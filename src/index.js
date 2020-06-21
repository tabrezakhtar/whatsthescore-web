import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import { BrowserRouter, NavLink, Switch, Route } from 'react-router-dom'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import rootReducer from './reducers'

import './sass/main.scss';
import App from './App';
import Matches from './matches';
import About from './about';

const store = createStore(
  rootReducer
)

ReactDOM.render(
  <Provider store={store}>
    <BrowserRouter>
      <header className="header">
        <div className="header__logo-box">
          <NavLink to='/'><img src="/ball.png" alt="Logo" className="header__logo"/><span>whatsthescore</span></NavLink>
        </div>

        <button class="hamburger" type="button">
          <span class="hamburger-box">
          <span class="hamburger-inner"></span>
          </span>
        </button>
        
        <ul className="header__menu">
          <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/">Home</NavLink></li>
          <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/matches">Matches</NavLink></li>
          <li className="menu__item"><NavLink exact activeClassName="header__menu-active"to="/about">About</NavLink></li>
        </ul>

      </header>

      <div className="main">
        <Switch>
          <Route exact path='/' component={App}/>
          <Route exact path='/matches' component={Matches}/>
          <Route exact path='/about' component={About}/>
        </Switch>
      </div>
    </BrowserRouter>
  </Provider>, document.getElementById('root'));

serviceWorker.unregister();