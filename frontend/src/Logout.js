import React from 'react';

export default function Logout() {
  React.useEffect(() => {
    fetch('http://localhost:8080/deauth').finally(() => {
      window.location.replace('/');
    });
  }, []);

  return <div style={{ padding: 24 }}>Выход из системы...</div>;
}
