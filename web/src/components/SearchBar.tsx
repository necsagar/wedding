"use client";

import { search } from "@/content/site";

const fields = [
  { id: "where", label: "Where", options: search.where },
  { id: "type", label: "Wedding type", options: search.type },
  { id: "month", label: "Month", options: search.month },
  { id: "guests", label: "Guests", options: search.guests },
];

export function SearchBar() {
  return (
    <form
      className="search"
      role="search"
      aria-label="Find a package"
      onSubmit={(event) => {
        event.preventDefault();
        document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {fields.map((field) => (
        <label key={field.id} className="search-field">
          <span>{field.label}</span>
          <select name={field.id} defaultValue={field.options[0]}>
            {field.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}
      <button type="submit" className="btn btn-primary search-button">
        Search
      </button>
    </form>
  );
}
