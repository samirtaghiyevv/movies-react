import { useState, type FC } from "react";

interface SelectionProps {
  title: string;
  options: { title: string; value: string }[];
  onChange?: (value: string) => void;
}

const Selection: FC<SelectionProps> = ({ title, options, onChange }) => {
  const [active, setActive] = useState(
    localStorage.getItem(title) || options[0].value,
  );
  const changeHandle = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      setActive(value);
      onChange?.(value);
    }
  };

  return (
    <select
      value={active}
      onChange={changeHandle}
      className="appearance-none capitalize outline-0 dark:bg-dark-secondary bg-light-secondary h-8 px-3 rounded-lg text-sm font-bold cursor-pointer"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.title}
        </option>
      ))}
    </select>
  );
};

export default Selection;
