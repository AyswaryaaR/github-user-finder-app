import "../styles/userSearch.css";
const UserProfile = ({ user }) => {
  return (
    <>
      <div>
        <img
          src={user.avatar_url}
          alt="avatar"
          width="100"
          style={{ marginTop: "14px" }}
        />
        <h2>{user.login}</h2>
        <p>
          Followers: {user.followers} <span/> Following: {user.following}
        </p>
      </div>
    </>
  );
};
export default UserProfile;
