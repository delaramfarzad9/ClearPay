
import { enquiryTopics } from "../data/contact";

export function validateContactField(name, value) {
  switch (name) {
    case "fullName":
      if (!value.trim()) {
        return "Please enter your full name.";
      }

      if (value.trim().length < 2) {
        return "Your name must contain at least 2 characters.";
      }

      return "";

    case "email":
      if (!value.trim()) {
        return "Please enter your email address.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Please enter a valid email address.";
      }

      return "";

    case "subject":
      if (!enquiryTopics.some((topic) => topic.value === value)) {
        return "Please select an enquiry topic.";
      }

      return "";

    case "message":
      if (!value.trim()) {
        return "Please enter your message.";
      }

      if (value.trim().length < 10) {
        return "Your message must contain at least 10 characters.";
      }

      if (value.length > 500) {
        return "Your message cannot exceed 500 characters.";
      }

      return "";

    case "consent":
      return value
        ? ""
        : "Please confirm that you agree to be contacted.";

    default:
      return "";
  }
}

export function validateContact(values) {
  const errors = {};

  Object.keys(values).forEach((name) => {
    const error = validateContactField(name, values[name]);

    if (error) {
      errors[name] = error;
    }
  });

  return errors;
}
