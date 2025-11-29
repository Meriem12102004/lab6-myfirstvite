import './ProfileCard.css';

function ProfileCard(props) {

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="profile-card">
      <div className="profile-card-content">
        <div className="profile-card-avatar">
          {getInitials(props.name)}
        </div>
        <h2>{props.name}</h2>
        <div className="profile-card-role">{props.role}</div>
        <div className="profile-card-email">
          <strong>📧 Email</strong>
          {props.email}
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;