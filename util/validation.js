export const validateForm = (values) => {
  let errors = {};

  Object.keys(values).forEach((key) => {
    if (!values[key].trim()) {
      errors[key] = `${key} Must be fill`;
    }
  });

  return errors;
};
