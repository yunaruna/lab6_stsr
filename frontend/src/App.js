import * as React from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Mainer from './mainer';
import Mainpage from './Mainpage';
import SignIn from './SignIn';
import SignUp from './SignUp';
import Logout from './Logout';
import Allfilms from './Allfilms';
import Myfilms from './Myfilms';
import Myonefilm from './Myonefilm';
import Addnewfilm from './Addnewfilm';
import Editfilm from './Editfilm';
import Searchfriend from './Searchfriend';
import Myfriends from './Myfriends';
import Showusercollection from './Showusercollection';
import Settingsaccount from './Settingsaccount';
import Events from './Events';
import Error from './Error';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Mainer />}>
        <Route index element={<Mainpage />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="logout" element={<Logout />} />
        <Route path="myfriends" element={<Myfriends />} />
        <Route path="settingsaccount" element={<Settingsaccount />} />
        <Route path="allfilms" element={<Allfilms />} />
        <Route path="editfilm" element={<Editfilm />} />
        <Route path="showusercollection" element={<Showusercollection />} />
        <Route path="myfilms" element={<Myfilms />} />
        <Route path="addnewfilm" element={<Addnewfilm />} />
        <Route path="searchfriend" element={<Searchfriend />} />
        <Route path="myonefilm" element={<Myonefilm />} />
        <Route path="events" element={<Events />} />
        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  );
}

export default App;
