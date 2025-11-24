import { useState, useMemo, useEffect } from "react";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { handleSubmitForm } from "../../redux/slices/contactSlice";
import { fetchList } from "../../redux/slices/listSlice";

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
  valueContainer: (base) => ({ ...base, padding: "0" }),
  input: (base) => ({ ...base, margin: 0, padding: 0 }),
  singleValue: (base) => ({ ...base, color: "#000" }),
  placeholder: (base) => ({ ...base, color: "#666" }),
  menu: (base) => ({ ...base, zIndex: 10 }),
};

const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  firstName: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, "Only letters allowed")
    .min(3, "First name must be at least 3 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, "Only letters allowed")
    .min(3, "Last name must be at least 3 characters")
    .required("Last name is required"),
  number: Yup.string()
    .matches(/^\d{8}$/, "Mobile number must be exactly 8 digits")
    .required("Mobile number is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  dealerState: Yup.string().required("State is required"),
  dealerCity: Yup.string().required("City is required"),
  detailIssue: Yup.string().required("Issue is required"),
  dealerDealership: Yup.string(),
  comment: Yup.string(),
});

const FormInput = ({ label, name, type = "text", formik, ...props }) => (
  <div>
    <label htmlFor={name} className="block text-xl mb-1">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={formik.values[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      className="w-full border-b-2 border-[#383737] py-2 bg-transparent focus:outline-none"
      {...props}
    />
    {formik.touched[name] && formik.errors[name] && (
      <div className="mt-1 text-red-500 text-sm">{formik.errors[name]}</div>
    )}
  </div>
);

const FormSelect = ({
  label,
  name,
  options,
  formik,
  isDisabled = false,
  isClearable = false,
  placeholder = "Select",
  onChange,
  isLoading = false,
}) => (
  <div>
    <label htmlFor={name} className="block text-xl mb-1">
      {label}
    </label>
    <Select
      inputId={name}
      name={name}
      options={options}
      value={
        formik.values[name]
          ? { label: formik.values[name], value: formik.values[name] }
          : null
      }
      onChange={(opt) =>
        onChange?.(opt) || formik.setFieldValue(name, opt?.value || "")
      }
      onBlur={() => formik.setFieldTouched(name, true)}
      styles={customSelectStyles}
      placeholder={placeholder}
      isDisabled={isDisabled}
      isClearable={isClearable}
      isLoading={isLoading}
    />
    {formik.touched[name] && formik.errors[name] && (
      <div className="mt-1 text-red-500 text-sm">{formik.errors[name]}</div>
    )}
  </div>
);

const ServiceForm = () => {
  const dispatch = useDispatch();
  const { stateList, cityList, dealerList, loading, error } = useSelector(
    (state) => state.list
  );
  const [formSubmitted, setFormSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      firstName: "",
      lastName: "",
      number: "",
      email: "",
      dealerState: "",
      dealerCity: "",
      dealerDealership: "",
      detailIssue: "",
      comment: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const payload = {
        ...values,
        number: `+230${values.number}`,
      };
      try {
        await dispatch(
          handleSubmitForm({ values: payload, type: "service" })
        ).unwrap();
        setFormSubmitted(true);
      } catch (error) {
        console.log("Submission error:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  // useEffect(() => {
  //   if (stateList.length === 0) {
  //     dispatch(fetchList({ params: { param: "states", type: "state" } }));
  //   }
  // }, [dispatch, stateList]);

  // useEffect(() => {
  //   if (formik.values.dealerState) {
  //     dispatch(
  //       fetchList({
  //         params: {
  //           param: `city?state=${formik.values.dealerState}`,
  //           type: "city",
  //         },
  //       })
  //     );
  //   }
  // }, [formik.values.dealerState, dispatch]);

  // useEffect(() => {
  //   if (formik.values.dealerCity) {
  //     dispatch(
  //       fetchList({
  //         params: {
  //           param: `dealerList?city=${formik.values.dealerCity}`,
  //           type: "dealer",
  //         },
  //       })
  //     );
  //   }
  // }, [formik.values.dealerCity, dispatch]);

  const stateOptions = useMemo(
    () =>
      stateList.map((state) => ({
        label: state,
        value: state,
      })),
    [stateList]
  );

  const cityOptions = useMemo(
    () =>
      cityList.map((city) => ({
        label: city,
        value: city,
      })),
    [cityList]
  );

  const dealershipOptions = useMemo(
    () =>
      dealerList.map((dealer) => ({
        label: dealer,
        value: dealer,
      })),
    [dealerList]
  );

  return (
    <div className="bg-[#f8f8f8] py-8">
      <div className="max-w-3xl mx-auto px-4">
        {formSubmitted ? (
          <div className="text-center py-10">
            <h2 className="text-2xl font-bold mb-4">We will be in touch</h2>
            <p className="text-gray-600">
              Thanks for providing your details,
              <br />
              our team will be in touch as soon as possible.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-center text-2xl font-semibold">
              {/* Please fill in the form below */}
              Keep your vehicle performing at its best.
            </h2>
            <h4 className="text-center text-2sm font-normal mb-8 md:mb-10">
              {/* Please fill in the form below */}
              Book your service appointment today by filling out the form below
              our team will contact you to confirm the details.
            </h4>
            {error && (
              <div className="text-red-500 text-center mb-4">
                Error: {error}
              </div>
            )}
            <form onSubmit={formik.handleSubmit} aria-labelledby="form-title">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormSelect
                  label="Title"
                  name="title"
                  options={[
                    { label: "Mr", value: "Mr" },
                    { label: "Mrs", value: "Mrs" },
                    { label: "Miss", value: "Miss" },
                  ]}
                  formik={formik}
                  isClearable
                />
                <FormInput
                  label="First Name"
                  name="firstName"
                  formik={formik}
                  placeholder="First Name"
                  onKeyDown={(e) => /\d/.test(e.key) && e.preventDefault()}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <FormInput
                  label="Last Name"
                  name="lastName"
                  formik={formik}
                  placeholder="Last Name"
                  onKeyDown={(e) => /\d/.test(e.key) && e.preventDefault()}
                />
                <FormInput
                  label="Mobile Number"
                  name="number"
                  type="tel"
                  formik={formik}
                  value={`+230 ${formik.values.number}`}
                  // placeholder="+230 Mobile Number"
                  inputMode="numeric"
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    const numericValue = inputValue.replace(/\D/g, "");
                    const digits =
                      numericValue.length > 3 ? numericValue.slice(3) : "";
                    formik.setFieldValue("number", digits.slice(0, 8));
                  }}
                />
              </div>

              <div className="mt-4">
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  formik={formik}
                  placeholder="Email Address"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold mt-6 mb-4">Location</h3>
                <div className="grid grid-cols-1 gap-4">
                  {/* <FormSelect
                    label="State"
                    name="dealerState"
                    options={stateOptions}
                    formik={formik}
                    isLoading={loading && stateOptions.length === 0}
                    onChange={(opt) => {
                      formik.setFieldValue("dealerState", opt?.value || "");
                      formik.setFieldValue("dealerCity", "");
                      formik.setFieldValue("dealerDealership", "");
                    }}
                  /> */}
                  {/* <FormSelect
                    label="City"
                    name="dealerCity"
                    options={cityOptions}
                    formik={formik}
                    isDisabled={!formik.values.dealerState}
                    isLoading={
                      loading &&
                      formik.values.dealerState &&
                      cityOptions.length === 0
                    }
                    onChange={(opt) => {
                      formik.setFieldValue("dealerCity", opt?.value || "");
                      formik.setFieldValue("dealerDealership", "");
                    }}
                  /> */}
                  <div className="mt-4">
                    <FormInput
                      label="State"
                      name="dealerState"
                      formik={formik}
                      placeholder="Enter State"
                    />
                  </div>

                  <div className="mt-4">
                    <FormInput
                      label="City"
                      name="dealerCity"
                      formik={formik}
                      placeholder="Enter City"
                    />
                  </div>
                  {/* <FormSelect
                    label="Dealership (Optional)"
                    name="dealerDealership"
                    options={dealershipOptions}
                    formik={formik}
                    isDisabled={!formik.values.dealerCity}
                    isLoading={
                      loading &&
                      formik.values.dealerCity &&
                      dealershipOptions.length === 0
                    }
                    isClearable
                  /> */}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-2">Details</h3>
                <FormSelect
                  label="Issue"
                  name="detailIssue"
                  options={[
                    { value: "Engine Issue", label: "Engine Issue" },
                    { value: "Brakes Problem", label: "Brakes Problem" },
                    { value: "AC Not Working", label: "AC Not Working" },
                    { value: "Other", label: "Other" },
                  ]}
                  formik={formik}
                />
              </div>

              <div className="mt-6">
                <label htmlFor="comment" className="block text-xl mb-1">
                  Comments (Optional)
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  rows="5"
                  placeholder="Is there anything you would like us to know?"
                  value={formik.values.comment}
                  onChange={formik.handleChange}
                  className="w-full p-3 bg-white focus:outline-none resize-none"
                />
              </div>

              <div className="text-center mt-10 md:mt-14">
                <button
                  type="submit"
                  disabled={formik.isSubmitting || loading}
                  className="text-gray-700 font-semibold w-full md:w-auto py-4 px-12 border-2 border-[#307fe2] disabled:opacity-50"
                >
                  {formik.isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ServiceForm;
