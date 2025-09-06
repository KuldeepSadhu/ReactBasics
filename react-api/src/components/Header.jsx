import React from 'react';

const Header = () => (
  <header className="ht-header">
    <div className="container">
      <nav className="navbar navbar-default navbar-custom">
        <div className="navbar-header logo">
          <div className="navbar-toggle" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1">
            <span className="sr-only">Toggle navigation</span>
            <div id="nav-icon1">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <a href="/">
            <img className="logo" src="/Film-Review-Movie-Database/images/logo1.png" alt="" width="119" height="58" />
          </a>
        </div>
        <div className="collapse navbar-collapse flex-parent" id="bs-example-navbar-collapse-1">
          <ul className="nav navbar-nav flex-child-menu menu-left">
            <li className="hidden">
              <a href="#page-top"></a>
            </li>
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown">
                Home <i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li><a href="/">Home 01</a></li>
                <li><a href="/Film-Review-Movie-Database/homev2.html">Home 02</a></li>
                <li><a href="/Film-Review-Movie-Database/homev3.html">Home 03</a></li>
              </ul>
            </li>
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown" data-hover="dropdown">
                movies<i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li className="dropdown">
                  <a href="#" className="dropdown-toggle" data-toggle="dropdown">Movie grid<i className="ion-ios-arrow-forward"></i></a>
                  <ul className="dropdown-menu level2">
                    <li><a href="/Film-Review-Movie-Database/moviegrid.html">Movie grid</a></li>
                    <li><a href="/Film-Review-Movie-Database/moviegridfw.html">movie grid full width</a></li>
                  </ul>
                </li>
                <li><a href="/Film-Review-Movie-Database/movielist.html">Movie list</a></li>
                <li><a href="/Film-Review-Movie-Database/moviesingle.html">Movie single</a></li>
                <li className="it-last"><a href="/Film-Review-Movie-Database/seriessingle.html">Series single</a></li>
              </ul>
            </li>
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown" data-hover="dropdown">
                celebrities <i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li><a href="/Film-Review-Movie-Database/celebritygrid01.html">celebrity grid 01</a></li>
                <li><a href="/Film-Review-Movie-Database/celebritygrid02.html">celebrity grid 02 </a></li>
                <li><a href="/Film-Review-Movie-Database/celebritylist.html">celebrity list</a></li>
                <li className="it-last"><a href="/Film-Review-Movie-Database/celebritysingle.html">celebrity single</a></li>
              </ul>
            </li>
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown" data-hover="dropdown">
                news <i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li><a href="/Film-Review-Movie-Database/bloglist.html">blog List</a></li>
                <li><a href="/Film-Review-Movie-Database/bloggrid.html">blog Grid</a></li>
                <li className="it-last"><a href="/Film-Review-Movie-Database/blogdetail.html">blog Detail</a></li>
              </ul>
            </li>
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown" data-hover="dropdown">
                community <i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li><a href="/Film-Review-Movie-Database/userfavoritegrid.html">user favorite grid</a></li>
                <li><a href="/Film-Review-Movie-Database/userfavoritelist.html">user favorite list</a></li>
                <li><a href="/Film-Review-Movie-Database/userprofile.html">user profile</a></li>
                <li className="it-last"><a href="/Film-Review-Movie-Database/userrate.html">user rate</a></li>
              </ul>
            </li>
          </ul>
          <ul className="nav navbar-nav flex-child-menu menu-right">
            <li className="dropdown first">
              <a className="btn btn-default dropdown-toggle lv1" data-toggle="dropdown" data-hover="dropdown">
                pages <i className="fa fa-angle-down" aria-hidden="true"></i>
              </a>
              <ul className="dropdown-menu level1">
                <li><a href="/Film-Review-Movie-Database/landing.html">Landing</a></li>
                <li><a href="/Film-Review-Movie-Database/404.html">404 Page</a></li>
                <li className="it-last"><a href="/Film-Review-Movie-Database/comingsoon.html">Coming soon</a></li>
              </ul>
            </li>
            <li><a href="#">Help</a></li>
            <li className="loginLink"><a href="#">LOG In</a></li>
            <li className="btn signupLink"><a href="#">sign up</a></li>
          </ul>
        </div>
      </nav>
      <div className="top-search">
        <select>
          <option value="united">TV show</option>
          <option value="saab">Others</option>
        </select>
        <input type="text" placeholder="Search for a movie, TV Show or celebrity that you are looking for" />
      </div>
    </div>
  </header>
);

export default Header;
