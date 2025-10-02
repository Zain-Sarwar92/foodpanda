const validateLogIn = ({ email, password }) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    return "Invalid email address";
  }

  if (!password || password.length < 6 || password.length > 100) {
    return "Password must be between 6 and 100 characters";
  }

  return null; // no errors
};

export default validateLogIn;
