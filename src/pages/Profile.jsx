import { useParams } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  return (
    <div>
      <h2>Employee Profile</h2>
      <p>Employee ID: {id}</p>
    </div>
  );
}

export default Profile;