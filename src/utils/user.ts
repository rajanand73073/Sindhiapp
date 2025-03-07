export const getFullName = (firstName, lastName) => {
  firstName = firstName || '';
  lastName = lastName || '';
  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
  return fullName;
};
