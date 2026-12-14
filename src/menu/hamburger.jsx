import React from 'react';
import { connect } from 'react-redux'
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

function Hamburger({selected, toggleMenu}) {
  function burgerClick() {
    toggleMenu(!selected.selected);
  }

  return (
    <IconButton color="inherit" aria-label={selected.selected ? 'close navigation menu' : 'open navigation menu'} onClick={burgerClick} sx={{mr: 1}}>
      <MenuIcon />
    </IconButton>
  )
}

const mapStateToProps = state => ({
  selected: state.selected
})

const mapDispatchToProps = dispatch => {
  return {
    toggleMenu: selected => dispatch({type: 'TOGGLE_MENU', payload: selected})
  }
}

export const HamburgerRaw = Hamburger;
export default connect(mapStateToProps, mapDispatchToProps)(Hamburger)
