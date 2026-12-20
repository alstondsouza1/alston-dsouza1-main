export const CONTACT_LIMITS = {
  name: 100,
  email: 200,
  subject: 150,
  message: 5000,
};

export function validateContact(input) {
  const fields = {};
  const errors = {};
  for (const [key, max] of Object.entries(CONTACT_LIMITS)) {
    const label = key[0].toUpperCase() + key.slice(1);
    const value = input[key];
    if (typeof value !== "string" || !value.trim())
      errors[key] = `${label} is required.`;
    else if (value.length > max)
      errors[key] = `${label} must be ${max} characters or fewer.`;
    else fields[key] = value.trim();
  }
  // Do not restrict names to ASCII; accept internationalized email characters.
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  return { fields, errors };
}
