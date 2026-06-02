import { useEffect, useRef, useState } from "react";

///first commit

///secend commit

//third commit
export default function CustomSelect({
  label,
  options = [],
  value,
  onChange,
  placeholder = "Select or type...",
  className = "",
  onAddNew,
}) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);

  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const filtered = options.filter((o) =>
    o.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const close = (e) => {
      if (!wrapperRef.current?.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const openDropdown = () => {
    setOpen(true);
    setSearch("");
    setHighlight(0);
    inputRef.current.focus();
  };

  const handleSelect = (item) => {
    onChange?.(item);
    setOpen(false);
    setSearch("");
  };

  const handleKeyDown = (e) => {
    if (!open) return;

    if (e.key === "ArrowDown") {
      setHighlight((h) => Math.min(h + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      setHighlight((h) => Math.max(h - 1, 0));
    }
    if (e.key === "Enter") {
      e.preventDefault();

      if (filtered[highlight]) {
        handleSelect(filtered[highlight]);
      } else if (search.trim()) {
        onAddNew?.(search);
        handleSelect(search);
      }
      setHighlight(0);
    }
    if (e.key === "Escape") {
      setOpen(false);
      setSearch("");
    }
  };

  return (
    <div ref={wrapperRef} className={`w-80 ${className}`}>
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div
        onClick={openDropdown}
        className={`
          relative flex items-center gap-2 rounded-xl border-2 px-3 py-2
          cursor-text bg-white transition 
          ${
            open
              ? "border-indigo-500 ring-2 ring-indigo-200"
              : "border-indigo-400"
          }
        `}>
        <input
          ref={inputRef}
          value={open ? search : value || ""}
          placeholder={placeholder}
          readOnly={!open}
          onChange={(e) => {
            setSearch(e.target.value);
            setHighlight(0);
          }}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-400"
        />
        <span
          className={`text-lg transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
          </svg>
        </span>
      </div>

      {open && (
        <div className="absolute z-20 mt-2 w-80 overflow-hidden rounded-2xl bg-white shadow-xl max-h-56 overflow-y-auto">
          {filtered.length === 0 && search.trim() && (
            <div className="px-4 py-3 text-sm text-gray-500">
              Press Enter to add “{search}”
            </div>
          )}
          {filtered.map((opt, i) => (
            <div
              key={opt}
              onMouseEnter={() => setHighlight(i)}
              onClick={() => handleSelect(opt)}
              className={`flex items-center justify-between px-4 py-2 text-sm cursor-pointer transition ${
                i === highlight
                  ? "bg-indigo-100 text-indigo-700"
                  : "hover:bg-gray-100"
              }`}>
              <span>{opt}</span>
              {value === opt && <span>✔️</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
