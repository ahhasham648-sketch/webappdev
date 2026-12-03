const getUniqueErrorMessage = (err) => {
  const field = Object.keys(err.keyValue || {})[0];
  if (!field) return "Unique field already exists";
  return field.charAt(0).toUpperCase() + field.slice(1) + " already exists";
};

const getErrorMessage = (err) => {
  if (err.code === 11000 || err.code === 11001) return getUniqueErrorMessage(err);
  if (err.errors) {
    const first = Object.values(err.errors).find((e) => e.message);
    if (first) return first.message;
  }
  return err.message || "Something went wrong";
};

export default { getErrorMessage };
