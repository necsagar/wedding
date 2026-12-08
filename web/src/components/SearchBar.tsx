"use client";

import { useRouter } from "next/navigation";
import { categories } from "@/content/packages";
import { search } from "@/content/site";

const fields = [
  { id: "where", label: "Where", options: [search.anywhere, ...categories.map((category) => category.label)] },
  { id: "type", label: "Wedding type", options: search.type },
  { id: "month", label: "Month", options: search.month },
  { id: "guests", label: "Guests", options: search.guests },
];

export function SearchBar() {
  const router = useRouter();
  return (
    <form
      className="search"
      role="search"
      aria-label="Find a package"
      onSubmit={(event) => {
        event.preventDefault();
        // The search opens the packages page at the kind of place that was chosen.
        const where = new FormData(event.currentTarget).get("where");
        const category = categories.find((item) => item.label === where);
        router.push(category ? `/packages#${category.id}` : "/packages");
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
