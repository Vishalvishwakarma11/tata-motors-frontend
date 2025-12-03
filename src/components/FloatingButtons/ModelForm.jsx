import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { handleSubmitForm } from "../../redux/slices/contactSlice";
import SelectDropdown from "./SelectDropdown";
import { modelOptions } from "./modelOptions";

const initialValues = {
  firstName: "",
  lastName: "",
  number: "",
  model: "",
  email: "",
  userAddress: "",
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
    .matches(/^\d{7,8}$/, "Phone number must be 7 or 8 digits")
    .required("Phone is required"),
  model: Yup.string()
    .notOneOf([""], "Select a model")
    .required("Model is required"),
  terms: Yup.boolean().oneOf([true], "Accept the terms"),
});

const inputClass =
  "border-b-2 border-[#383737] w-full outline-none px-2 py-2 min-h-[42px] placeholder-[#383737]";
const errorClass = "text-xs min-h-[20px] mt-1 text-[#ed454f]";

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
          <SelectDropdown
            options={options}
            value={options.find((opt) => opt.value === field.value) || null}
            onChange={(val) => form.setFieldValue(name, val.value)}
            placeholder={placeholder}
          />
        ) : type === "tel" ? (
          <div>
            <input
              {...field}
              type="tel"
              placeholder={placeholder}
              className={inputClass}
              value={`+230 ${field.value}`}
              inputMode="numeric"
              onChange={(e) => {
                const inputValue = e.target.value;
                const numericValue = inputValue.replace(/\D/g, "");
                const digits =
                  numericValue.length > 3 ? numericValue.slice(3) : "";
                form.setFieldValue(name, digits.slice(0, 8));
              }}
            />
          </div>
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

const ModelForm = ({ type = "callback", onClose }) => {
  const dispatch = useDispatch();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);

  const handleSubmit = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      const payload = {
        ...values,
        number: `+230${values.number}`,
      };
      await dispatch(
        handleSubmitForm({
          values: payload,
          type: type === "callback" ? "callback" : "testdrive",
        })
      ).unwrap();
      setIsSubmitted(true);
    } catch (error) {
      setSubmissionError("Failed to submit the form. Please try again.");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000]">
      <div className="bg-white text-black rounded shadow-2xl w-full max-w-2xl relative max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between p-6 md:p-8 border-b sticky top-0 bg-white z-10">
          <p className="text-2xl font-semibold">
            {type === "callback"
              ? "Request a call back"
              : "Ready to experience the drive?"}

            {type !== "callback" && (
              <p className="text-sm font-normal">
                Book your test drive today and discover the performance comfort,
                and innovation that make the difference.
                {/*Simply fill
                out the form below, and our team will contact you to confirm
                your appointment. */}
              </p>
            )}
          </p>

          <button
            onClick={onClose}
            className="text-2xl font-bold text-gray-700 hover:text-red-500"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto px-6 md:px-8 py-4">
          {isSubmitted ? (
            <div className="text-center py-8">
              <p className="text-2xl font-bold mb-4">We will be in touch</p>
              <p className="text-gray-600">
                Thanks for providing your details,
                <br />
                our team will be in touch as soon as possible.
              </p>
            </div>
          ) : (
            <>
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
                <Form className="flex flex-col">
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
                      placeholder="Email ID"
                      type="email"
                    />
                    <FieldWithError name="userAddress" placeholder="Address" />
                  </div>

                  <label className="flex items-start gap-2 text-sm mt-2 cursor-pointer">
                    <Field
                      type="checkbox"
                      name="terms"
                      className="mt-1 w-4 h-4 accent-blue-600"
                    />
                    <span>
                      I agree to the{" "}
                      <a href="#" className="text-blue-600 underline">
                        Terms and Conditions →
                      </a>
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
    </div>
  );
};

export default ModelForm;
