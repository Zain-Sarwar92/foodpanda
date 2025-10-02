const validateSignup = ({ name, email, password }) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || name.length < 3 || name.length > 30) {
    return "Name must be between 3 and 30 characters";
  }

  if (!email || !emailRegex.test(email)) {
    return "Invalid email address";
  }

  if (!password || password.length < 6 || password.length > 100) {
    return "Password must be between 6 and 100 characters";
  }

  return null; // no errors
};

export default validateSignup;
