import { useState, useEffect } from "react";
import { getActivities } from "../api/activities";

import ActivityList from "./ActivityList";
import ActivityForm from "./ActivityForm";

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);

  const syncActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  useEffect(() => {
    syncActivities();
  }, []);

  return (
    <>
      <h1>Activities</h1>
<<<<<<< HEAD
      <ActivityList activities={activities} />
=======
      <ActivityList activities={activities} syncActivities={syncActivities} />
>>>>>>> 91757c8 (creating individual list items and delete buttons)
      <ActivityForm syncActivities={syncActivities} />
    </>
  );
}
