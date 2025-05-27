import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import CustomInput from "./CustomInput";
import CarModelSelect from "./CarModelSelect";
import axios from "axios";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  number: Yup.string()
    .matches(/^\d+$/, "Must be a valid number")
    .min(10, "Must be at least 10 digits")
    .max(10, "Must be at most 10 digits")
    .required("Mobile Number is required"),
  carModel: Yup.string().required("Car model is required"),
});

const MainForm = () => {
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await axios.post(
        "http://192.168.5.74:5000/api/forms",
        values
      );
      alert("Form submitted successfully!");
      resetForm();
    } catch (error) {
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Formik
        initialValues={{ name: "", email: "", number: "", carModel: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="max-w-md p-4 md:min-w-[400px] md:mr-0 md:ml-auto  mr-auto ml-auto  w-full shadow-lg rounded-md bg-white opacity-90">
            <p className="font-medium mb-6">
              Interested to know more about Tata.ev Cars <br /> Please share
              your contact details and we will connect with you.
            </p>

            <Field name="name">
              {({ field, form, meta }) => (
                <CustomInput
                  label="Name"
                  id="name"
                  {...field}
                  {...meta}
                  type="text"
                />
              )}
            </Field>
            {errors.name && touched.name && (
              <div className="text-red-600 text-sm -mt-4 mb-3">
                {errors.name}
              </div>
            )}

            <Field name="email">
              {({ field, form, meta }) => (
                <CustomInput
                  label="Email"
                  id="email"
                  {...field}
                  {...meta}
                  type="email"
                />
              )}
            </Field>
            {errors.email && touched.email && (
              <div className="text-red-600 text-sm -mt-4 mb-3">
                {errors.email}
              </div>
            )}

            <Field name="number">
              {({ field, form, meta }) => (
                <CustomInput
                  label="Mobile Number"
                  id="number"
                  {...field}
                  {...meta}
                  type="text"
                  onChange={(e) => {
                    let value = e.target.value.replace(/[^0-9]/g, "");
                    if (value.length > 10) {
                      value = value.slice(0, 10);
                    }
                    e.target.value = value;
                    e.target.dispatchEvent(
                      new Event("input", { bubbles: true })
                    );
                    form.setFieldValue("number", value);
                  }}
                />
              )}
            </Field>
            {errors.number && touched.number && (
              <div className="text-red-600 text-sm -mt-4 mb-3">
                {errors.number}
              </div>
            )}

            <Field name="carModel">
              {({ field, form, meta }) => (
                <CarModelSelect
                  label="Model"
                  id="carModel"
                  {...field}
                  {...meta}
                />
              )}
            </Field>
            {errors.carModel && touched.carModel && (
              <div className="text-red-600 text-sm -mt-4 mb-3">
                {errors.carModel}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-2 rounded-md mt-4"
            >
              {isSubmitting ? "Submitting..." : "Submit"}{" "}
            </button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default MainForm;
