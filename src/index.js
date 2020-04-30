import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from './serviceWorker';
import { BrowserRouter, Switch, Route } from 'react-router-dom'

import './sass/main.scss';
import App from './App';

ReactDOM.render(
  <BrowserRouter>
    <Switch>
      <Route exact path='/' component={App}/>
    </Switch>
  </BrowserRouter>, document.getElementById('root'));

serviceWorker.unregister();