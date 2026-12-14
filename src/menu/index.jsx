import React from 'react';
import { connect } from 'react-redux'
import { NavLink } from 'react-router-dom'
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

function Menu({selected, closeMenu}) {
  const links = [
    {label: 'Home', to: '/'},
    {label: 'Matches', to: '/matches'},
    {label: 'About', to: '/about'}
  ];

  return (
    <Drawer anchor="left" open={Boolean(selected.selected)} onClose={closeMenu}
      PaperProps={{sx: {
        width: {xs: 'min(84vw, 320px)', sm: 320},
        background: 'rgba(18, 24, 24, 0.9)',
        backdropFilter: 'blur(18px)',
        borderRight: '1px solid rgba(255,255,255,0.14)'
      }}}
    >
      <Box sx={{p: 2}} role="presentation">
        <List>
          {links.map(({label, to}) => (
            <ListItem key={to} disablePadding>
              <ListItemButton
                component={NavLink}
                exact
                to={to}
                onClick={closeMenu}
                activeStyle={{backgroundColor: 'rgba(212,242,58,0.16)', color: '#D4F23A'}}
              >
                <ListItemText primary={label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  )
}

const mapStateToProps = state => ({
  selected: state.selected
})

const mapDispatchToProps = dispatch => ({
  closeMenu: () => dispatch({type: 'TOGGLE_MENU', payload: false})
})

export const MenuRaw = Menu;
export default connect(mapStateToProps, mapDispatchToProps)(Menu)