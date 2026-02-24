import { useState, useEffect } from "react";

type Props = {
  onSearch: (value: string) => void;
};

export const SearchBar = ({ onSearch }: Props) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(value);
    }, 400); // debounce 400ms

    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <input
      type="text"
      placeholder="Search pokemon..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{
        padding: 10,
        width: 300,
        borderRadius: 8,
        border: "1px solid #ccc",
      }}
    />
  );
};