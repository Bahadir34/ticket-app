import React, { FC, ReactNode } from "react";

interface Props {
  isRequired: boolean;
  htmlFor: string;
  label: String;
  children: ReactNode;
}

const Fieldset: FC<Props> = ({ htmlFor, label, isRequired, children }) => {
  return (
    <fieldset>
      <label htmlFor={htmlFor} className="block text-sm mb-1">
        {label} {isRequired && <span className="text-red-500">*</span>}
      </label>
      {children}
    </fieldset>
  );
};

export default Fieldset;
