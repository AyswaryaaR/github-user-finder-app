const RepoList = ({ repos }) => {
  return (
    <>
      {repos.map((repo, index) => (
        // <ul>
        //   <li key={repo.id}>{repo.name}</li>
        // </ul>
        <div>
          {`${index + 1}. ${repo.name}`}
          <br />
        </div>
      ))}
    </>
  );
};
export default RepoList;
