<<<<<<< HEAD
export default function ActivityList({ activities }) {
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>{activity.name}</li>
=======
import ActivityListItem from "./ActivityListItem";

export default function ActivityList({ activities, syncActivities }) {
  return (
    <ul>
      {activities.map((activity) => (
        <ActivityListItem
          key={activity.id}
          activity={activity}
          syncActivities={syncActivities}
        ></ActivityListItem>
>>>>>>> 91757c8 (creating individual list items and delete buttons)
      ))}
    </ul>
  );
}
