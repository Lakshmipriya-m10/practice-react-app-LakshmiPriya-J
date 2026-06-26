
import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  return (
    <div className ="container">
<ProfileCard 
      name="Lakshmi Priya"
      age={36}
      bio="Full Stack Developer"
/>
<ProfileCard
    name="Joy"
    age={46}
    bio="UI Designer"
/>

<ProfileCard
    name="April"
    age={22}
    bio="QA Engineer"
/>
    </div>
  );
}

export default ProfileContainer;