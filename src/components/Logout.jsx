import ConfirmModal from "./ConfirmModal";

function Logout({ setAuthToken, setShowLogout }) {
  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setAuthToken(null); // the dashboard route then redirects to /login
  };

  return (
    <ConfirmModal
      title="Log out?"
      text="You will need your email and password to come back."
      action="Log out"
      onConfirm={handleLogout}
      onClose={() => setShowLogout(false)}
    />
  );
}

export default Logout;
