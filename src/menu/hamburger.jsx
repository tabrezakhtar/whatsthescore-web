import React from 'react';
import { connect } from 'react-redux'
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';

function Hamburger({selected, toggleMenu}) {
  function burgerClick() {
    toggleMenu(!selected.selected);
  }

  return (
    <Tooltip title={selected.selected ? 'Close menu' : 'Open menu'}>
      <IconButton color="inherit" aria-label={selected.selected ? 'close navigation menu' : 'open navigation menu'} onClick={burgerClick} sx={{mr: 1}}>
        <MenuIcon />
      </IconButton>
    </Tooltip>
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
