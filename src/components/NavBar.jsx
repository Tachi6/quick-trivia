import { NavLink } from 'react-router';

export const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to={'/'}>PLAY</NavLink>
        </li>
        <li>
          <NavLink to={'/settings'}>SETTINGS</NavLink>
        </li>
        <li>
          <NavLink to={'/rules'}>RULES</NavLink>
        </li>
        <li>
          <NavLink to={'/records'}>RECORDS</NavLink>
        </li>
        <li>
          <NavLink to={'/about'}>ABOUT</NavLink>
        </li>
      </ul>
    </nav>
  );
};
