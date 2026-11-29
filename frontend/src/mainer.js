import React, { Component } from 'react';
import { Outlet } from 'react-router-dom';
import Appbar from './AccountMenu';

export default class Mainer extends Component {
  render() {
    return (
      <>
        <Appbar />
        <Outlet />
      </>
    );
  }
}
