import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Select from "react-select";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { handleSubmitForm } from "../../redux/slices/contactSlice";
import { modelOptions } from "../FloatingButtons/modelOptions";

const initialValues = {
  firstName: "",
  lastName: "",
  number: "",
  model: "",
  email: "",
  userPincode: "",
  terms: false,
};

const validationSchema = Yup.object({
  firstName: Yup.string()
    .min(3, "First name must be at least 3 characters")
    .matches(/^[A-Za-z\s]+$/, "Only letters allowed")
    .required("First name is required"),
  lastName: Yup.string()
    .min(3, "Last name must be at least 3 characters")
    .matches(/^[A-Za-z\s]+$/, "Only letters allowed")
    .required("Last name is required"),
  number: Yup.string()
    .matches(/^\d{10}$/, "Mobile number must be exactly 10 digits")
    .required("Phone is required"),
  model: Yup.string()
    .notOneOf([""], "Select a model")
    .required("Model is required"),
  terms: Yup.boolean()
    .oneOf([true], "You must accept the terms")
    .required("You must accept the terms"),
});

const inputClass =
  "border-b-2 border-[#383737] w-full outline-none px-2 py-2 min-h-[42px] placeholder-[#383737]";
const errorClass = "text-xs min-h-[20px] mt-1 text-[#ed454f]";
const customSelectStyles = {
  control: (base) => ({
    ...base,
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "2px solid #383737",
    borderRadius: 0,
    boxShadow: "none",
    padding: "2px 0",
    minHeight: "42px",
  }),
  indicatorSeparator: () => ({ display: "none" }),
  dropdownIndicator: (base) => ({ ...base, padding: 0 }),
  valueContainer: (base) => ({ ...base, padding: 0 }),
  input: (base) => ({ ...base, margin: 0, padding: 0 }),
  singleValue: (base) => ({ ...base, color: "#000" }),
  placeholder: (base) => ({ ...base, color: "#666" }),
  menu: (base) => ({ ...base, zIndex: 10 }),
};

const FieldWithError = ({
  name,
  placeholder,
  type = "text",
  as = "input",
  options,
}) => (
  <div className="w-full">
    <Field name={name}>
      {({ field, form }) =>
        as === "select" ? (
          <Select
            options={options}
            placeholder={placeholder}
            styles={customSelectStyles}
            className="w-full"
            value={options.find((opt) => opt.value === field.value) || null}
            onChange={(selected) =>
              form.setFieldValue(name, selected?.value || "")
            }
            onBlur={() => form.setFieldTouched(name, true)}
            isSearchable
          />
        ) : (
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className={inputClass}
            maxLength={type === "tel" ? 10 : undefined}
            onInput={(e) => {
              if (type === "tel") {
                e.target.value = e.target.value.replace(/\D/g, "");
              } else if (name === "firstName" || name === "lastName") {
                e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
              }
            }}
          />
        )
      }
    </Field>
    <div className={errorClass}>
      <ErrorMessage name={name} />
    </div>
  </div>
);

const SalesForm = ({ bg }) => {
  const dispatch = useDispatch();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);

  const handleSubmit = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      await dispatch(handleSubmitForm({ values, type: "sales" })).unwrap();
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmissionError("Failed to submit the form. Please try again.");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`flex items-center justify-center bg-[#f8f8f0] ${
        bg != "1" ? "px-4 py-8" : " px-0 py-0"
      }`}
    >
      <div className="w-full max-w-3xl bg-white text-black p-6 md:p-8 relative flex flex-col">
        {isSubmitted ? (
          <div className="text-center py-10">
            <h2 className="text-2xl font-bold mb-4">We will be in touch</h2>
            <p className="text-gray-600">
              Thanks for providing your details,
              <br />
              our team will get back to you soon.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-center text-2xl font-semibold mb-8">
              Please fill in the form below
            </h2>
            {submissionError && (
              <div className="text-center text-[#ed454f] mb-4">
                {submissionError}
              </div>
            )}
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <FieldWithError name="firstName" placeholder="First Name" />
                  <FieldWithError name="lastName" placeholder="Last Name" />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <FieldWithError
                    name="number"
                    placeholder="Phone Number"
                    type="tel"
                  />
                  <FieldWithError
                    name="model"
                    as="select"
                    options={modelOptions}
                    placeholder="Select Model"
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <FieldWithError
                    name="email"
                    placeholder="Email ID (Optional)"
                    type="email"
                  />
                  <FieldWithError
                    name="userPincode"
                    placeholder="Pincode (Optional)"
                  />
                </div>

                <label className="flex items-start gap-2 text-sm mt-2 cursor-pointer">
                  <Field
                    type="checkbox"
                    name="terms"
                    className="mt-1 w-4 h-4 accent-blue-600"
                  />
                  <span>
                    I agree to the{" "}
                    <Link
                      to="/terms-conditions"
                      className="text-blue-600 underline"
                    >
                      Terms and Conditions →
                    </Link>
                  </span>
                </label>
                <div className={errorClass}>
                  <ErrorMessage name="terms" />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 w-full md:w-auto self-start border border-blue-600 text-blue-600 px-4 py-2 transition duration-200 hover:bg-blue-600 hover:text-white disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </Form>
            </Formik>
          </>
        )}
      </div>
    </div>
  );
};

export default SalesForm;
