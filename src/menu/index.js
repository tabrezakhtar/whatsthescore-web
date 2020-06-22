import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'

function Hamburger({toggleMenu}) {

  const [selected, setSelected] = useState(false);

  //const isSelected = selected ? ' is-active' : '';

  function burgerClick() {
    setSelected(!selected)
    toggleMenu(!selected);
  }

  return (
    <ul className={'header__menu'}>
      <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/">Home</NavLink></li>
      <li className="menu__item"><NavLink exact activeClassName="header__menu-active" to="/matches">Matches</NavLink></li>
      <li className="menu__item"><NavLink exact activeClassName="header__menu-active"to="/about">About</NavLink></li>
    </ul>
  )
}

export default Hamburger;
