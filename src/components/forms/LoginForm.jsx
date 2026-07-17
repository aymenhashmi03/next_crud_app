"use client";

import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useRouter } from "next/navigation";
const router = useRouter();

export default function LoginForm() {

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
}
const validateForm = () => {

  const newErrors = {};

  if (!formData.username.trim()) {
    newErrors.username = "Username is required";
  }

  if (!formData.password.trim()) {
    newErrors.password = "Password is required";
  }

  if (!formData.confirmPassword.trim()) {
    newErrors.confirmPassword = "Confirm Password is required";
  }

  if (
    formData.password &&
    formData.confirmPassword &&
    formData.password !== formData.confirmPassword
  ) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  console.log(formData);

  router.push("/dashboard");
};
