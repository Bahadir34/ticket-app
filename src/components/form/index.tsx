import { Ticket } from "@/types";
import React, { FC } from "react";
import Fieldset from "./fieldset";
import {
  categories,
  priorities,
  priority_names,
  status_values,
} from "@/utils/constanst";
import SubmitButton from "./submit-button";
import { createTicketAction, updateTicketAction } from "@/utils/actions";

interface Props {
  isEditMode: boolean;
  editItem?: Ticket;
}

const Form: FC<Props> = ({ isEditMode, editItem }) => {
  console.log(editItem);
  return (
    <div className="max-w-[600px] mt-3">
      <form
        action={!isEditMode ? createTicketAction : updateTicketAction}
        className="flex flex-col gap-5"
      >
        {isEditMode && (
          <input
            name="id"
            type="text"
            defaultValue={editItem?.id}
            className="hidden"
          />
        )}

        <Fieldset isRequired htmlFor="title" label="Başlık">
          <input
            id="title"
            name="title"
            type="text"
            required
            maxLength={100}
            defaultValue={editItem?.title}
            className="input"
          />
        </Fieldset>
        <Fieldset label="Açıklama" htmlFor="description" isRequired>
          <textarea
            name="description"
            required
            defaultValue={editItem?.description}
            className="input resize-y min-h-20 max-h-96"
            maxLength={500}
            rows={4}
          />
        </Fieldset>
        <Fieldset label="Kategori" htmlFor="category" isRequired>
          <select
            name="category"
            id="category"
            className="input"
            defaultValue={editItem?.category}
            required
          >
            <option value="">Kategori Seçiniz</option>
            {categories.map((category, index) => (
              <option key={index} value={category.value}>
                {category.value}
              </option>
            ))}
          </select>
        </Fieldset>
        <Fieldset htmlFor="priority" label="Öncelik" isRequired>
          <div className="flex items-center gap-2">
            {priorities.map((item, index) => {
              return (
                <div className="flex items-center gap-1" key={index}>
                  <input
                    defaultChecked={editItem?.priority === item}
                    id={`${item}`}
                    type="radio"
                    value={item}
                    required
                    name="priority"
                    className="size-4 text-blue-600 bg-gray-700 border-gray-600 focus:ring-blue-600 ring-offset-gray-800 focus:ring-2"
                  />
                  <label
                    htmlFor={`${item}`}
                    className="text-sm font-medium  cursor-pointer hover:text-blue-400"
                  >
                    {item} ({priority_names[item]})
                  </label>
                </div>
              );
            })}
          </div>
        </Fieldset>
        <Fieldset htmlFor="progress" label={`İlerleme`} isRequired>
          <input
            type="range"
            name="progress"
            min={0}
            max={100}
            step={5}
            defaultValue={editItem?.progress || 0}
          />
        </Fieldset>
        <Fieldset htmlFor="status" label={"Durum"} isRequired>
          <select
            name="status"
            id="status"
            className="input"
            defaultValue={editItem?.status}
            required
          >
            <option value="">Durum Seçiniz</option>
            {status_values.map((status, index) => (
              <option key={index} value={status}>
                {status}
              </option>
            ))}
          </select>
        </Fieldset>
        <SubmitButton mode={isEditMode} />
      </form>
    </div>
  );
};

export default Form;
