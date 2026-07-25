import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import api from '../../lib/api/apiClient'
function RegisterForm() {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(null);

  const registerMutation = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post(
        "/auth/register",
        userData
      );
      return response.data;
    },
    onSuccess: () => {
      navigate("/login");
    },
    onError: (err) => {
      console.error(err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Registration failed"
      );
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (
      !formValues.name ||
      !formValues.email ||
      !formValues.password ||
      !formValues.confirmPassword
    ) {
      setError("All fields are required");
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    registerMutation.mutate({
      name: formValues.name,
      email: formValues.email,
      password: formValues.password,
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl text-center">
          Create an account
        </CardTitle>
        <CardDescription className="text-center">
          Enter your details to register
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <div className="p-3 rounded-md text-sm bg-red-100 text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <Input
              name="name"
              placeholder="John Doe"
              value={formValues.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formValues.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input
              type="password"
              name="password"
              placeholder="********"
              value={formValues.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Confirm Password
            </label>
            <Input
              type="password"
              name="confirmPassword"
              placeholder="********"
              value={formValues.confirmPassword}
              onChange={handleInputChange}
              required
            />
          </div>

          <Button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full"
          >
            {registerMutation.isPending
              ? "Creating account..."
              : "Create Account"}
          </Button>
        </CardContent>

        <CardFooter className="flex justify-center">
          <div className="text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="cursor-pointer text-primary hover:underline"
            >
              Sign in
            </span>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

export default RegisterForm;