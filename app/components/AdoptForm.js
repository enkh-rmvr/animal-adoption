"use client";

import { useState } from "react";

function validate(form) {
  const errors = {};

  if (form.name.trim() === "") {
    errors.name = "Нэрээ бичнэ үү";
  }

  if (!/^[0-9]{8}$/.test(form.phone)) {
    errors.phone = "Утас 8 оронтой байх ёстой";
  }

  if (form.reason.trim().length < 10) {
    errors.reason = "Дор хаяж 10 үсэгтэй бичнэ үү";
  }

  if (!form.promise) {
    errors.promise = "Амлалтаа чагтлана уу";
  }

  return errors;
}

export default function AdoptForm({ animal }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    reason: "",
    promise: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);
    }
  }

  if (success) {
    return (
      <div className="border rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold">
          {animal.emoji}🏠 Баярлалаа, {form.name}!
        </h2>

        <p className="mt-4 text-lg">{animal.name} удахгүй таны гэрт очно.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div>
        <label className="block font-bold mb-2">Таны нэр</label>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border rounded-xl p-3 w-full"
          placeholder="Нэрээ бичнэ үү"
        />

        <p className="text-red-500">{errors.name}</p>
      </div>

      <div>
        <label className="block font-bold mb-2">Утас</label>

        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="border rounded-xl p-3 w-full"
          placeholder="Утасны дугаар"
        />

        <p className="text-red-500">{errors.phone}</p>
      </div>

      <div>
        <label className="block font-bold mb-2">Яагаад үрчлэх вэ?</label>

        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          className="border rounded-xl p-3 w-full"
          rows="5"
          placeholder="Шалтгаанаа бичнэ үү"
        />

        <p className="text-red-500">{errors.reason}</p>
      </div>

      <div>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="promise"
            checked={form.promise}
            onChange={handleChange}
          />
          Хайрлаж өсгөнө
        </label>

        <p className="text-red-500">{errors.promise}</p>
      </div>

      <button type="submit" className="bg-blue-500 text-white rounded-xl p-4">
        🏠 Үрчлэх хүсэлт илгээх
      </button>
    </form>
  );
}
