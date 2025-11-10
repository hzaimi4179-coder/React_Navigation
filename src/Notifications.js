import { useState } from 'react';

function Notifications() {
  const [notifications, setNotifications] = useState(3); // exemple de valeur > 0

  return (
    <div>
      {notifications > 0 && <p>Vous avez des notifications</p>}
      <button onClick={() => setNotifications(notifications + 1)}>Ajouter</button>
      <button onClick={() => setNotifications(notifications - 1)}>Supprimer</button>
    </div>
  );
}

export default Notifications;
