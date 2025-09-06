import React from 'react';

const Navbar = () => (
  <nav className="plex-navbar">
    <ul>
      {/* <li><a href="/">Home</a></li> */}
      {/* <li><a href="#movies">Movies</a></li> */}
      {/* <li><a href="#tv">TV Shows</a></li> */}
      {/* <li><a href="#celebrities">Celebrities</a></li> */}
      {/* <li><a href="#news">News</a></li> */}
      <li><a href="#community">Community</a></li>
    </ul>
    <div className="plex-navbar-search">
      <input type="text" placeholder="Search movies, shows, people..." />
    </div>
  </nav>
);

export default Navbar;
