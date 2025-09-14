import { Button } from "@mui/material";
import "./contact.css";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";
import Input from "../../Assets/Others/Input";
import { useState } from "react";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const FormValues = [
    {
      id: 1,
      label: "Name",
      name: "name",
    },
    {
      id: 2,
      label: "E-mail",
      name: "email",
    },
    {
      id: 3,
      label: "Your Website/Company",
      name: "WebSite",
    },
    {
      id: 5,
      label: "Services you want",
      name: "services",
    },
    {
      id: 4,
      label: "Your Message",
      name: "Note",
      multiline: true,
      rows: 3,
    },
  ];

  const validationSchema = Yup.object({
    name: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "Only letters allowed")
      .required("Name is required"),
    email: Yup.string()
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format")
      .required("Email is required"),
    Note: Yup.string()
      .min(5, "Message too short")
      .required("Message is required"),
    services: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "Only letters allowed")
      .required("Please Write about services you want"),
  });

  const form = useFormik({
    initialValues: {
      name: "",
      email: "",
      WebSite: "",
      services: "",
      Note: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsSubmitting(true);

      try {
        const response = await fetch(
          "https://script.google.com/macros/s/AKfycbz_nFK81WJxggsiygB6c9vXAfiEu-ZANpEtbDSbAbh5ywQNiPpLBZ8EpWkEMncjMnw/exec",
          {
            method: "POST",
            body: JSON.stringify(values),
          }
        );

        if (response.ok) {
          toast.success("Submitted successfully!");
          resetForm();
        } else {
          toast.error("Submission failed.");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error submitting form.");
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <div className="ovs-contact">
      <div className="container">
        <form onSubmit={form.handleSubmit} className="card cd">
          <div className="row g-4 justify-content-center">
            <h1>Contact OYS</h1>
            {FormValues.map((item) => (
              <div key={item.id} className="col-md-6 col-sm-12 my-2">
                {/* Error message display */}
                {form.touched[item.name] && form.errors[item.name] && (
                  <div
                    className="text-light mt-1 mb-2"
                    style={{ fontSize: "0.875rem" }}
                  >
                    *{form.errors[item.name]}
                  </div>
                )}
                <Input
                  Change={form.handleChange}
                  onBlur={form.handleBlur}
                  label={item.label}
                  name={item.name}
                  values={form.values[item.name]}
                  multiline={item.multiline}
                  rows={item.rows}
                />
              </div>
            ))}
          </div>
          <Button
            type="submit"
            variant="contained"
            className="transparent-btn"
            sx={{ mt: 2 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
